import networkx as nx
import numpy as np

class TrustGraph:
    def __init__(self):
        self.graph = nx.Graph()
        self._initialize_sample_graph()

    def _initialize_sample_graph(self):
        edges = [
            ("user_001", "merchant_001", {"weight": 5}),
            ("user_002", "merchant_003", {"weight": 7}),
            ("user_003", "merchant_001", {"weight": 4}),
        ]
        self.graph.add_edges_from(edges)

    def compute_trust_score(self, user_id: str, receiver_id: str) -> float:
        if self.graph.has_edge(user_id, receiver_id):
            weight = self.graph[user_id][receiver_id]["weight"]
            return float(min(weight * 10, 100))

        try:
            path_len = nx.shortest_path_length(self.graph, user_id, receiver_id)
            return max(0, 100 - path_len * 20)
        except:
            return 0.0

    def get_trust_neighbors(self, user_id: str):
        if user_id not in self.graph:
            return []
        return list(self.graph.neighbors(user_id))
