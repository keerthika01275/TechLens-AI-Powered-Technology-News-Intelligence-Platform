from app.features.base_repository import BaseRepository
from app.models.technology import Technology


class TechnologyRepository(BaseRepository[Technology]):
    """
    Repository layer for Technology entity operations.
    """
    def __init__(self):
        super().__init__(Technology)

    # Any technology-specific queries can be added here
