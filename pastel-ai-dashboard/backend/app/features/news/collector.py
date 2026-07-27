import time
from datetime import datetime, timezone
import httpx
import feedparser
from typing import List, Dict, Any, Optional

def struct_time_to_datetime(struct: Any) -> Optional[datetime]:
    if not struct:
        return None
    try:
        return datetime.fromtimestamp(time.mktime(struct), tz=timezone.utc)
    except Exception:
        return None


class NewsCollector:
    """
    Orchestrates fetching raw tech intelligence feeds from Hacker News, arXiv, GitHub, and RSS blogs.
    """
    def __init__(self):
        self.headers = {
            "User-Agent": "TechLens Intelligence Platform/1.0.0 (keerthika@test.com)"
        }

    def fetch_hacker_news(self, limit: int = 15) -> List[Dict[str, Any]]:
        articles = []
        try:
            # Get top stories
            top_stories_url = "https://hacker-news.firebaseio.com/v0/topstories.json"
            response = httpx.get(top_stories_url, headers=self.headers, timeout=10.0)
            if response.status_code != 200:
                print(f"Hacker News top stories failed: {response.status_code}")
                return []
            
            story_ids = response.json()[:limit]
            for story_id in story_ids:
                try:
                    item_url = f"https://hacker-news.firebaseio.com/v0/item/{story_id}.json"
                    item_response = httpx.get(item_url, headers=self.headers, timeout=5.0)
                    if item_response.status_code == 200:
                        item = item_response.json()
                        if not item or item.get("type") != "story":
                            continue
                        
                        published_time = None
                        if item.get("time"):
                            published_time = datetime.fromtimestamp(item["time"], tz=timezone.utc)
                            
                        articles.append({
                            "title": item.get("title"),
                            "description": f"Hacker News story by {item.get('by')} with {item.get('score', 0)} points.",
                            "content": None,
                            "url": item.get("url") or f"https://news.ycombinator.com/item?id={story_id}",
                            "source": "Hacker News",
                            "author": item.get("by"),
                            "published_at": published_time
                        })
                except Exception as e:
                    print(f"Error fetching HN item {story_id}: {e}")
        except Exception as e:
            print(f"Error collecting Hacker News: {e}")
        return articles

    def fetch_arxiv(self, tech_names: List[str], limit: int = 10) -> List[Dict[str, Any]]:
        papers = []
        if not tech_names:
            return []
        try:
            # Construct a search query for arxiv: e.g. title/abstract matches
            queries = [f'ti:"{name}" OR abs:"{name}"' for name in tech_names]
            search_query = " OR ".join(queries)
            
            arxiv_url = f"https://export.arxiv.org/api/query?search_query={search_query}&sortBy=submittedDate&sortOrder=descending&max_results={limit}"
            
            response = httpx.get(arxiv_url, headers=self.headers, timeout=15.0)
            if response.status_code != 200:
                print(f"arXiv search failed: {response.status_code}")
                return []
                
            feed = feedparser.parse(response.text)
            for entry in feed.entries:
                authors_list = [author.name for author in entry.authors] if hasattr(entry, 'authors') else ["Unknown"]
                published_at = struct_time_to_datetime(entry.published_parsed) if hasattr(entry, 'published_parsed') else None
                
                papers.append({
                    "title": entry.title.replace("\n", " ").strip(),
                    "authors": ", ".join(authors_list),
                    "abstract": entry.summary.replace("\n", " ").strip() if hasattr(entry, 'summary') else "",
                    "url": entry.link,
                    "published_date": published_at
                })
        except Exception as e:
            print(f"Error collecting arXiv: {e}")
        return papers

    def fetch_github_trending(self, tech_names: List[str], limit: int = 5) -> List[Dict[str, Any]]:
        projects = []
        for tech in tech_names:
            try:
                # Search repositories matching technology name, sorted by stars
                search_url = f"https://api.github.com/search/repositories?q={tech}&sort=stars&order=desc&per_page={limit}"
                response = httpx.get(search_url, headers=self.headers, timeout=10.0)
                if response.status_code != 200:
                    print(f"GitHub search for {tech} failed: {response.status_code}")
                    continue
                    
                items = response.json().get("items", [])
                for item in items:
                    projects.append({
                        "name": item.get("name"),
                        "url": item.get("html_url"),
                        "stars": item.get("stargazers_count", 0),
                        "language": item.get("language"),
                        "tech_name": tech
                    })
            except Exception as e:
                print(f"Error collecting GitHub trending for {tech}: {e}")
        return projects

    def fetch_blog_rss(self, feed_url: str, source_name: str) -> List[Dict[str, Any]]:
        articles = []
        try:
            response = httpx.get(feed_url, headers=self.headers, timeout=15.0)
            if response.status_code != 200:
                print(f"RSS fetch for {source_name} failed: {response.status_code}")
                return []
                
            feed = feedparser.parse(response.text)
            for entry in feed.entries:
                pub_time = struct_time_to_datetime(entry.published_parsed) if hasattr(entry, 'published_parsed') else None
                
                desc = None
                if hasattr(entry, 'summary'):
                    desc = entry.summary
                elif hasattr(entry, 'description'):
                    desc = entry.description
                    
                content = None
                if hasattr(entry, 'content') and entry.content:
                    content = entry.content[0].value
                elif hasattr(entry, 'description') and not desc:
                    content = entry.description
                    
                articles.append({
                    "title": entry.title,
                    "description": desc,
                    "content": content,
                    "url": entry.link,
                    "source": source_name,
                    "author": entry.author if hasattr(entry, 'author') else None,
                    "published_at": pub_time
                })
        except Exception as e:
            print(f"Error collecting blog RSS {source_name}: {e}")
        return articles
