class UnifiedDNA:
    def __init__(self, sender_dna, receiver_dna, trust_graph):
        self.sender_dna = sender_dna
        self.receiver_dna = receiver_dna
        self.trust_graph = trust_graph

    def get_unified_dna(self, user_id: str):
        send_dna = self.sender_dna.get_sender_dna(user_id)

        trust_neighbors = self.trust_graph.get_trust_neighbors(user_id)
        trust_scores = [
            self.trust_graph.compute_trust_score(user_id, n)
            for n in trust_neighbors[:3]
        ] if trust_neighbors else [0]

        trust_graph_info = {
            "trust_score": sum(trust_scores) / len(trust_scores),
            "trusted_neighbors": trust_neighbors
        }

        return {
            "send_DNA": send_dna,
            "trust_graph": trust_graph_info
        }
