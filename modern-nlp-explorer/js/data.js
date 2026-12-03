window.NLP_DATA = {
  timeline: [
    {
      id: "embeddings",
      year: "2013 – 2014",
      tabTitle: "Vector Từ vựng Tĩnh",
      fullTitle: "Kỷ nguyên Không gian Vector Từ vựng (Static Word Embeddings)",
      summary: "Thay thế biểu diễn rời rạc thưa thớt (One-Hot, TF-IDF) bằng các vector thực dày đặc (Dense Vectors) học từ ngữ cảnh lân cận, nơi hình học không gian phản ánh trực tiếp quan hệ ngữ nghĩa.",
      models: ["Word2Vec (Skip-gram / CBOW)", "GloVe", "FastText Subword"],
      breakthroughs: [
        "Đại số ngữ nghĩa tuyến tính kinh điển: vec('Vua') - vec('Đàn ông') + vec('Phụ nữ') ≈ vec('Nữ hoàng').",
        "FastText đưa thông tin hình thái học cấp độ cụm ký tự (character n-grams) để xử lý từ hiếm ngoài từ điển.",
        "Trở thành tầng nhúng (Embedding Layer) khởi nguyên cho toàn bộ kỷ nguyên học sâu."
      ],
      limitations: [
        "Mỗi từ bị đóng băng trong duy nhất MỘT vector tĩnh bất kể ngữ cảnh ('ngân hàng' thương mại và 'ngân hàng' đề thi bị gộp làm một).",
        "Không nắm bắt được cú pháp câu dài và trật tự tương tác phức tạp."
      ]
    },
    {
      id: "seq2seq",
      year: "2014 – 2016",
      tabTitle: "Seq2Seq LSTM & Attention Sơ khai",
      fullTitle: "Mạng Tuần tự Hồi quy & Cơ chế Attention Khởi nguyên",
      summary: "Kiến trúc Encoder–Decoder dựa trên LSTM/GRU kết hợp cơ chế chú ý Bahdanau/Luong mở ra thế hệ Dịch máy Nơ-ron (NMT) đầu-cuối đầu tiên.",
      models: ["Bi-LSTM + CRF", "Bahdanau Attention", "Google Neural Machine Translation", "ELMo"],
      breakthroughs: [
        "Cơ chế Cổng nhớ (Gates) giảm triệt tiêu đạo hàm, giúp mô hình xử lý chuỗi hàng chục từ.",
        "Attention giải phóng Decoder khỏi nút thắt nén toàn bộ câu nguồn vào một vector cố định duy nhất.",
        "ELMo chứng minh sức mạnh của vector biểu diễn thay đổi linh hoạt theo ngữ cảnh hai chiều."
      ],
      limitations: [
        "Bản chất tuần tự bước t phụ thuộc t-1 ngăn cản việc huấn luyện song song quy mô lớn trên cụm GPU.",
        "Vẫn suy giảm trí nhớ nhanh chóng khi văn bản kéo dài hàng trăm từ."
      ]
    },
    {
      id: "transformer",
      year: "2017",
      tabTitle: "Đột phá Kiến trúc Transformer",
      fullTitle: "Cuộc Cách Mạng Transformer — 'Attention Is All You Need'",
      summary: "Loại bỏ hoàn toàn đệ quy tuần tự, sử dụng Multi-Head Self-Attention tính toán tương tác trực tiếp giữa mọi cặp token trong O(1) bước truyền tin và song song hóa 100% trên phần cứng tăng tốc.",
      models: ["Scaled Dot-Product Attention", "Multi-Head Attention", "RoPE / Positional Encoding"],
      breakthroughs: [
        "Song song hóa toàn diện quá trình huấn luyện, mở khóa khả năng học trên hàng chục nghìn tỷ token.",
        "Nhiều đầu chú ý (Heads) chuyên môn hóa tự động: đầu bắt cú pháp, đầu bắt đồng sở chỉ đại từ, đầu bắt quan hệ nhân quả.",
        "Đặt nền móng thống nhất cho cả Ngôn ngữ, Thị giác (ViT), Âm thanh và Sinh học phân tử."
      ],
      limitations: [
        "Chi phí bộ nhớ ma trận Attention chuẩn tăng bậc hai O(N²), thúc đẩy sự ra đời của FlashAttention, Ring Attention và kiến trúc lai tuyến tính."
      ]
    },
    {
      id: "plm",
      year: "2018 – 2021",
      tabTitle: "Mô hình Tiền huấn luyện (BERT / GPT-3)",
      fullTitle: "Kỷ nguyên Pre-training Tự Giám Sát & Quy Luật Mở Rộng (Scaling Laws)",
      summary: "Học tự giám sát trên kho dữ liệu khổng lồ để nắm bắt tri thức thế giới, sau đó tinh chỉnh (Fine-tune) hoặc học ngay trong ngữ cảnh (In-Context Few-shot Learning).",
      models: ["BERT / DeBERTa-v3", "GPT-3", "T5 / BART", "PhoBERT (Tiếng Việt)"],
      breakthroughs: [
        "Encoder hai chiều (BERT/DeBERTa) đạt đỉnh cao ở các bài toán phân loại, NER và trích xuất đặc trưng.",
        "Decoder tự hồi quy quy mô lớn chứng minh năng lực xuất hiện tự thân (Emergent Abilities) mà không cần huấn luyện lại trọng số.",
        "Hệ sinh thái tiếng Việt bứt phá với PhoBERT và các bộ dữ liệu chuẩn hóa bản địa."
      ],
      limitations: [
        "Chưa được căn chỉnh sâu với ý định con người, dễ bịa đặt thông tin tự tin (Hallucination) và thiếu khả năng suy luận kiểm chứng."
      ]
    },
    {
      id: "alignment_rag",
      year: "2022 – 2024",
      tabTitle: "Alignment (RLHF/DPO) & Hệ thống RAG",
      fullTitle: "Căn Chỉnh Ý Định Con Người & Kiến Trúc Truy Xuất Tri Thức (RAG)",
      summary: "Kết hợp Tinh chỉnh theo Chỉ dẫn (SFT), Tối ưu hóa Phản hồi (RLHF/DPO) với Kho Vector Tri thức động giúp LLM trở thành trợ lý thực chiến trong doanh nghiệp.",
      models: ["ChatGPT / GPT-4", "Gemini 1.5 Long-Context", "Claude 3.5", "BGE-M3 / ColBERTv2", "QLoRA"],
      breakthroughs: [
        "Cửa sổ ngữ cảnh nhảy vọt từ 4K lên 1M–2M tokens nhờ RoPE mở rộng và Ring Attention.",
        "Kiến trúc Hybrid RAG + Reranker giảm mạnh hiện tượng ảo giác và cung cấp trích dẫn nguồn kiểm chứng được.",
        "Kỹ thuật QLoRA/PEFT dân chủ hóa việc tinh chỉnh mô hình lớn trên phần cứng phổ thông."
      ],
      limitations: [
        "Phản hồi một lượt (System-1) vẫn dễ vấp ngã trước bài toán quy hoạch dài hạn, chứng minh toán học hoặc sửa lỗi kho mã nguồn lớn."
      ]
    },
    {
      id: "frontier_2026",
      year: "2025 – 2026+",
      tabTitle: "Reasoning RLVR, MoE, Diffusion LLM & Agents",
      fullTitle: "Kỷ Nguyên Suy Luận Tự Kiểm Chứng, Chuyên Gia Thưa & Tác Tử Đa Phương Thức",
      summary: "Mở rộng tính toán thời điểm suy luận (Test-Time Compute) qua Học tăng cường có kiểm chứng (RLVR), kiến trúc Ultra-Sparse MoE kết hợp Attention lai tuyến tính, Diffusion LLMs sinh song song và hệ sinh thái AI Agents chuẩn hóa qua MCP.",
      models: ["Gemini Đa phương thức & Deep Think", "GPT-5 / o-series RLVR", "Claude 4", "DeepSeek-V3.2 / R2 MoE", "Qwen 3 & Llama 4", "Diffusion LLMs"],
      breakthroughs: [
        "Mô hình tự suy nghĩ chuỗi dài, tự viết test kiểm tra giả thuyết và tự sửa sai trước khi xuất kết quả (System-2 Reasoning).",
        "Kiến trúc Ultra-Sparse MoE + Multi-Head Latent Attention (MLA) giảm 80–90% chi phí KV-Cache trong khi giữ trí thông minh đỉnh cao.",
        "Diffusion LLMs phá vỡ giới hạn sinh từng từ tuần tự, kết xuất hàng nghìn token/giây song song; Omni-modal Agents trực tiếp nghe, nhìn và điều khiển phần mềm."
      ],
      limitations: [
        "Thách thức quản trị an toàn tác tử tự chủ (Agentic Safety), bảo mật chống Indirect Prompt Injection và tối ưu năng lượng suy luận."
      ]
    }
  ],

  categories: [
    { id: "all", name: "Tất cả Mô-đun (12)" },
    { id: "generative", name: "Suy luận & Tác tử AI" },
    { id: "rag_search", name: "GraphRAG & Tìm kiếm Nơ-ron" },
    { id: "understanding", name: "Hiểu & Khai phá Cấu trúc" },
    { id: "speech_multi", name: "Đa phương thức & Giọng nói" },
    { id: "domain", name: "Chuyên sâu (Code, Y sinh, Luật)" }
  ],

  applications: [
    {
      id: "reasoning-assistants",
      title: "Trợ Lý Suy Luận Sâu (Test-Time Reasoning Assistants)",
      category: "generative",
      categoryLabel: "Suy luận & Tác tử AI",
      icon: "🧠",
      shortDesc: "Sử dụng Học tăng cường có kiểm chứng (RLVR) để phân rã bài toán khoa học, chiến lược và logic nhiều tầng, tự phản biện các giả thuyết sai trước khi kết luận.",
      archBadge: "Sparse MoE Decoder + RLVR Chain-of-Thought + MLA KV-Cache",
      metrics: "ARC-AGI, GPQA Diamond, Humanity's Last Exam, IFEval",
      pipeline: ["Prompt Analysis", "Dynamic Thinking Budget", "Multi-Path CoT Exploration", "Self-Verification", "Structured Synthesis"],
      exampleInput: "Thiết kế kiến trúc phân tán chịu lỗi đa vùng (Multi-region Active-Active) cho hệ thống thanh toán 50.000 TPS với ngân sách hạ tầng giới hạn.",
      exampleOutput: "Phân tích định lý CAP/PACELC, sơ đồ phân mảnh cơ sở dữ liệu CockroachDB/Spanner, tính toán độ trễ đồng thuận Raft và kịch bản diễn tập Chaos Engineering.",
      realWorld: [
        "Hỗ trợ nhà nghiên cứu kiểm tra chứng minh toán học và thiết kế thí nghiệm vật lý/hóa học.",
        "Gia sư AI thích ứng tự động phát hiện lỗ hổng tư duy của người học qua từng bước giải.",
        "Hoạch định kịch bản tài chính và tối ưu hóa vận trù học đa ràng buộc."
      ],
      challenges: [
        "Cân bằng linh hoạt ngân sách suy nghĩ (Adaptive Thinking Effort) để không gây trễ với câu hỏi đơn giản.",
        "Tránh hiện tượng 'Overthinking' lặp vòng suy luận không cần thiết."
      ]
    },
    {
      id: "agentic-graphrag",
      title: "Hệ Thống Agentic RAG & Đồ Thị Tri Thức (GraphRAG)",
      category: "rag_search",
      categoryLabel: "GraphRAG & Tìm kiếm Nơ-ron",
      icon: "🕸️",
      shortDesc: "Vượt xa RAG một bước cổ điển: Tác tử tự động lập kế hoạch truy vấn lặp nhiều vòng trên cả Kho Vector lẫn Đồ thị Tri thức để trả lời câu hỏi tổng hợp toàn cục.",
      archBadge: "Query Planner Agent + Hybrid Dense/BM25 + Knowledge Graph + Cross-Reranker",
      metrics: "RAGAS Faithfulness, Multi-Hop Recall, Citation Precision",
      pipeline: ["Sub-Query Decomposition", "Vector + Graph Traversal", "Cross-Encoder Reranking", "Sufficiency Check Loop", "Grounded Citation Output"],
      exampleInput: "So sánh sự thay đổi điều khoản bảo mật dữ liệu xuyên biên giới trong 4 bộ hợp đồng đối tác châu Âu giai đoạn 2024–2026.",
      exampleOutput: "Bảng đối chiếu chi tiết từng điều khoản thay đổi kèm trích dẫn chính xác đến từng đoạn văn bản [HĐ-EU-2026, Điều 9.4] và cảnh báo điểm lệch chuẩn GDPR.",
      realWorld: [
        "Nền tảng quản trị tri thức hợp nhất cho tập đoàn đa quốc gia hàng triệu tài liệu.",
        "Hệ thống tổng hợp bằng chứng khoa học đa bài báo không bị giới hạn bởi tìm kiếm cục bộ.",
        "Kiểm toán nội bộ tự động phát hiện mâu thuẫn giữa quy chế công ty và hợp đồng thực tế."
      ],
      challenges: [
        "Chi phí xây dựng và cập nhật gia tăng (Incremental Indexing) cho Đồ thị Tri thức quy mô lớn.",
        "Bảo toàn phân quyền truy cập (ACL) ở cấp độ từng đoạn tài liệu khi tạo vector."
      ]
    },
    {
      id: "neural-semantic-search",
      title: "Tìm Kiếm Ngữ Nghĩa Đa Tương Tác & Xếp Hạng Nơ-Ron",
      category: "rag_search",
      categoryLabel: "GraphRAG & Tìm kiếm Nơ-ron",
      icon: "🔎",
      shortDesc: "Hiểu sâu ý định tìm kiếm đa ngôn ngữ và đa phương thức (văn bản + ảnh), khớp chính xác khái niệm dù không trùng bất kỳ từ khóa bề mặt nào.",
      archBadge: "Matryoshka Bi-Encoder (BGE-M3 / Qwen-Embed) + Late Interaction ColBERT",
      metrics: "NDCG@10, MRR, Recall@100 ở độ trễ < 20ms",
      pipeline: ["Intent Expansion", "Matryoshka Binary/Int8 HNSW", "ColBERT Token-Level MaxSim", "Personalized Neural Rerank"],
      exampleInput: "tai nghe chống ồn đeo êm cho người hay đeo kính ngồi làm việc quán cà phê",
      exampleOutput: "Xếp hạng đầu các mẫu tai nghe đệm mút hoạt tính giảm áp lực gọng kính và khử ồn dải giọng nói người xung quanh.",
      realWorld: [
        "Thanh tìm kiếm thông minh cho thương mại điện tử, kho học liệu và cổng dịch vụ công.",
        "Hệ thống chống trùng lặp hồ sơ và phát hiện đạo văn ngữ nghĩa xuyên ngôn ngữ.",
        "Gợi ý sản phẩm/nội dung theo ngữ cảnh phiên tương tác thời gian thực."
      ],
      challenges: [
        "Nén vector Matryoshka / Binary Quantization giảm 32 lần RAM mà vẫn giữ trên 97% độ chính xác.",
        "Xử lý truy vấn chứa điều kiện phủ định ('laptop mỏng nhẹ KHÔNG có card rời')."
      ]
    },
    {
      id: "software-engineering-agents",
      title: "Kỹ Sư Phần Mềm AI Tự Chủ & Kiến Tạo Kho Mã Nguồn",
      category: "domain",
      categoryLabel: "Chuyên sâu (Code, Y sinh, Luật)",
      icon: "⚡",
      shortDesc: "Đọc hiểu đồ thị phụ thuộc toàn bộ dự án (Repo-scale), tự tái cấu trúc kiến trúc, viết code tốc độ cao (kết hợp Diffusion/Speculative Decoding), chạy test và vá lỗi bảo mật.",
      archBadge: "Code-Reasoning LLM + Diffusion Fast-Edit + AST Graph + Sandbox Terminal",
      metrics: "SWE-bench Verified, LiveCodeBench, CyberSecEval",
      pipeline: ["AST & Call-Graph Indexing", "Multi-File Edit Plan", "Speculative / Diffusion Synthesis", "Test & Linter Execution", "Self-Healing Patch"],
      exampleInput: "Nâng cấp tầng xác thực toàn dự án sang chuẩn Passkeys/WebAuthn, đảm bảo tương thích ngược và đạt 100% độ phủ bài kiểm thử tích hợp.",
      exampleOutput: "Tạo bản cập nhật đồng bộ trên 14 tệp backend/frontend, migration cơ sở dữ liệu và vượt qua toàn bộ bộ kiểm thử tự động.",
      realWorld: [
        "Tự động hóa giải quyết Issue tồn đọng, nâng cấp framework cũ và chuyển đổi ngôn ngữ lập trình.",
        "Chuyển đổi ngôn ngữ tự nhiên thành pipeline phân tích dữ liệu (Text-to-SQL / Python).",
        "Kiểm thử xâm nhập phòng thủ tự động phát hiện và vá lỗ hổng SQLi, SSRF, Race Condition."
      ],
      challenges: [
        "Đảm bảo tính nhất quán kiến trúc dài hạn, không sinh mã thừa (Code Bloat) hoặc thư viện không tồn tại.",
        "Cô lập môi trường thực thi (Sandboxing) tuyệt đối an toàn khi chạy mã tự sinh."
      ]
    },
    {
      id: "omni-speech-translation",
      title: "Đối Thoại Giọng Nói Bản Địa & Phiên Dịch Tức Thời",
      category: "speech_multi",
      categoryLabel: "Đa phương thức & Giọng nói",
      icon: "🎙️",
      shortDesc: "Mô hình Âm thanh – Ngôn ngữ hợp nhất (Native Speech-to-Speech) hiểu trực tiếp ngữ điệu, cảm xúc, tiếng thở và phiên dịch song song giữ nguyên màu giọng người nói.",
      archBadge: "Discrete Neural Audio Codec + Omni-Modal Transformer + Streaming Vocoder",
      metrics: "End-to-End Latency (< 220ms), WER, BLEU-Speech, Speaker Similarity",
      pipeline: ["Streaming Audio Tokenization", "Joint Acoustic-Semantic Reasoning", "Barge-in Detection", "Expressive Audio Synthesis"],
      exampleInput: "Cuộc họp trực tuyến 3 bên Việt – Nhật – Đức cần phiên dịch cabin đồng thời ngay khi người nói chưa dứt câu.",
      exampleOutput: "Luồng âm thanh dịch song song trễ dưới 0.8 giây, giữ đúng sắc thái nhấn nhá và thuật ngữ kỹ thuật chuyên ngành.",
      realWorld: [
        "Trợ lý giọng nói đàm thoại tự nhiên hỗ trợ ngắt lời tức thì (Full-duplex Conversation).",
        "Tổng đài chăm sóc khách hàng thông minh nhận biết tâm trạng khẩn cấp của người gọi.",
        "Công cụ hỗ trợ giao tiếp không rào cản cho người khiếm thính và du lịch quốc tế."
      ],
      challenges: [
        "Khác biệt cấu trúc trật tự từ (VD: động từ đứng cuối câu trong tiếng Nhật/Đức) khi dịch đồng thời.",
        "Chống tấn công giả mạo sinh trắc học giọng nói (Deepfake Audio Watermarking)."
      ]
    },
    {
      id: "contextual-nmt",
      title: "Dịch Thuật Cấp Độ Toàn Tài Liệu & Thích Ứng Văn Hóa",
      category: "speech_multi",
      categoryLabel: "Đa phương thức & Giọng nói",
      icon: "🌐",
      shortDesc: "Dịch trọn vẹn sách, hồ sơ thầu và kịch bản phim với độ nhất quán đại từ nhân xưng tiếng Việt, thuật ngữ chuyên ngành và văn phong bản địa hoàn hảo.",
      archBadge: "Long-Context Multilingual LLM + Dynamic Glossary + QE Reranking",
      metrics: "COMET-22, MetricX, Doc-Level Consistency Score",
      pipeline: ["Document Context Analysis", "Character/Entity Relationship Map", "Glossary-Constrained Translation", "Neural Quality Estimation"],
      exampleInput: "Dịch tiểu thuyết 350 trang sang tiếng Việt: giữ đúng xưng hô biến chuyển tinh tế giữa các nhân vật theo diễn biến tâm lý từ xa lạ đến thân thiết.",
      exampleOutput: "Bản dịch giàu chất văn học, xưng hô 'tôi – anh / mình – cậu' chuyển biến tự nhiên theo đúng mạch truyện xuyên suốt các chương.",
      realWorld: [
        "Xuất bản đa ngôn ngữ cho tài liệu khoa học, hồ sơ pháp lý và bản địa hóa game cốt truyện lớn.",
        "Bảo tồn kho tàng văn bản cổ (Hán – Nôm) và ngôn ngữ các dân tộc thiểu số ít dữ liệu.",
        "Hệ thống hậu biên tập tự động (Automatic Post-Editing) nâng cấp bản dịch thô lên chuẩn xuất bản."
      ],
      challenges: [
        "Xử lý lối chơi chữ, thành ngữ văn hóa bản địa và các cấu trúc ẩn chủ ngữ.",
        "Kiểm soát không bỏ sót dòng hoặc tóm tắt nhầm khi dịch đoạn văn siêu dài."
      ]
    },
    {
      id: "zero-shot-ie-docai",
      title: "Bóc Tách Thực Thể Zero-Shot & Trí Tuệ Tài Liệu (Document AI)",
      category: "understanding",
      categoryLabel: "Hiểu & Khai phá Cấu trúc",
      icon: "📑",
      shortDesc: "Đọc trực tiếp bố cục hình ảnh + văn bản của hóa đơn, bảng biểu phức tạp, chữ viết tay để xuất ra cấu trúc dữ liệu chuẩn Schema 100% hợp lệ.",
      archBadge: "Vision-Language Document Encoder + ModernBERT / GLiNER2 + Grammar-Constrained JSON",
      metrics: "ANLS, DocVQA, Entity Macro-F1, Schema Validity Rate",
      pipeline: ["Visual Layout & Table Detection", "Zero-Shot Span Extraction (GLiNER)", "Cross-Field Arithmetic Check", "Strict JSON/SQL Export"],
      exampleInput: "Bộ 500 tờ khai hải quan và hóa đơn thương mại đa định dạng (scan nghiêng, đóng dấu đè chữ) cần đối chiếu tổng tiền và mã HS.",
      exampleOutput: "Xuất JSON chuẩn hóa toàn bộ dòng hàng, tự động phát hiện 3 hóa đơn có sai lệch tổng cộng cột thành tiền.",
      realWorld: [
        "Tự động hóa quy trình thẩm định tín dụng, bồi thường bảo hiểm và kế toán doanh nghiệp.",
        "Số hóa kho lưu trữ lịch sử, hồ sơ địa chính và văn bằng chứng chỉ.",
        "Trích xuất thông số kỹ thuật từ bản vẽ và catalogue công nghiệp sang cơ sở dữ liệu ERP."
      ],
      challenges: [
        "Bảng biểu gộp ô phức tạp kéo dài qua nhiều trang và tài liệu chụp bằng điện thoại thiếu sáng.",
        "Thực thể lồng nhau nhiều cấp trong văn bản hành chính tiếng Việt."
      ]
    },
    {
      id: "absa-social-intelligence",
      title: "Phân Tích Cảm Xúc Đa Khía Cạnh & Thấu Hiểu Thị Trường",
      category: "understanding",
      categoryLabel: "Hiểu & Khai phá Cấu trúc",
      icon: "📡",
      shortDesc: "Giải mã sắc thái cảm xúc tinh vi trên từng khía cạnh sản phẩm, nhận diện tiếng lóng, viết tắt mạng xã hội và câu nói mỉa mai hai tầng nghĩa.",
      archBadge: "ModernBERT / PhoBERT-v2 Fine-tuned + Aspect-Opinion Triplet Extraction",
      metrics: "Aspect-Sentiment Triplet F1, Sarcasm Detection F1",
      pipeline: ["Social Text Normalization", "Aspect-Opinion Span Pairing", "Fine-Grained Emotion Classification", "Anomaly & Trend Alerting"],
      exampleInput: "Giao diện app ngân hàng mới mượt thật sự, chuyển khoản 1 giây ăn ngay, nhưng phí duy trì thẻ quốc tế hơi chát nha!",
      exampleOutput: "[Trải nghiệm UI: Tích cực +0.95] • [Tốc độ giao dịch: Tích cực +0.97] • [Biểu phí thẻ: Tiêu cực -0.79]",
      realWorld: [
        "Bảng điều khiển lắng nghe thương hiệu thời gian thực trên hàng triệu thảo luận mỗi ngày.",
        "Phân tích nguyên nhân gốc rễ khiến khách hàng rời bỏ dịch vụ (Churn Analysis) từ nhật ký chat.",
        "Đo chỉ số tâm lý thị trường vĩ mô từ luồng tin tức kinh tế toàn cầu."
      ],
      challenges: [
        "Ngôn ngữ mạng biến đổi liên tục theo trào lưu mới mỗi tuần.",
        "Tốc độ xử lý luồng (Streaming) hàng chục nghìn bản tin/giây với chi phí hạ tầng tối thiểu."
      ]
    },
    {
      id: "executive-synthesis",
      title: "Tổng Hợp Đa Nguồn & Tóm Tắt Điều Hành Kiểm Chứng",
      category: "generative",
      categoryLabel: "Suy luận & Tác tử AI",
      icon: "📝",
      shortDesc: "Cô đọng hàng trăm trang báo cáo, cuộc họp kéo dài nhiều giờ và chuỗi thảo luận phân tán thành bản đúc kết chiến lược có gắn kết ngược từng câu về nguồn gốc.",
      archBadge: "Long-Context Hybrid SSM-Transformer + Entailment Attribution Verifier",
      metrics: "AlignScore, FactScore, Fine-Grained Citation Recall",
      pipeline: ["Multi-Source Ingestion", "Discourse & Speaker Graph", "Salience Clustering", "Attributed Abstractive Synthesis"],
      exampleInput: "Tổng hợp 18 biên bản họp dự án quý III cùng 120 luồng thảo luận kỹ thuật để báo cáo Ban Giám đốc.",
      exampleOutput: "Bản tóm tắt 1 trang nêu bật 4 thành tựu đã hoàn thành, 2 rủi ro trễ tiến độ kèm đường dẫn mở đúng phút phát biểu trong cuộc họp gốc.",
      realWorld: [
        "Trợ lý họp thông minh tự động giao việc lên Jira/Linear sau khi kết thúc cuộc gọi.",
        "Hệ thống điểm tin chiến lược cá nhân hóa cho lãnh đạo và chuyên gia phân tích.",
        "Tóm tắt tiến trình điều trị dài hạn cho hội đồng chuyên môn bệnh viện."
      ],
      challenges: [
        "Đảm bảo mọi mệnh đề trong bản tóm tắt đều được suy ra hợp lệ (Logical Entailment) từ văn bản gốc.",
        "Tránh thiên kiến ưu tiên đầu/cuối văn bản mà bỏ quên dữ kiện quan trọng nằm ở giữa."
      ]
    },
    {
      id: "biomedical-clinical-ai",
      title: "Trí Tuệ Ngôn Ngữ Y Sinh & Hỗ Trợ Quyết Định Lâm Sàng",
      category: "domain",
      categoryLabel: "Chuyên sâu (Code, Y sinh, Luật)",
      icon: "🧬",
      shortDesc: "Hợp nhất hồ sơ bệnh án phi cấu trúc, y văn thế giới và hướng dẫn điều trị Bộ Y tế để hỗ trợ chẩn đoán phân biệt, cảnh báo tương tác thuốc và khám phá dược phẩm.",
      archBadge: "Clinical Reasoning LLM + Biomedical Knowledge Graph + Negation/Temporal Parser",
      metrics: "MedQA, HealthBench, Clinical Safety Concordance",
      pipeline: ["PII De-identification", "Temporal Clinical Timeline", "Guideline Cross-Check", "Clinician-in-the-Loop Recommendation"],
      exampleInput: "Tóm tắt diễn biến xét nghiệm 6 tháng của bệnh nhân đa bệnh lý và kiểm tra tương tác đơn thuốc 7 hoạt chất dự kiến kê.",
      exampleOutput: "Biểu đồ dòng thời gian lâm sàng chuẩn hóa, cảnh báo mức độ Nghiêm trọng giữa 2 hoạt chất cạnh tranh chuyển hóa CYP3A4 kèm tài liệu tham khảo dược thư.",
      realWorld: [
        "Ghi chép bệnh án tự động từ hội thoại bác sĩ – bệnh nhân giúp bác sĩ dành trọn thời gian khám.",
        "Đối chiếu tiêu chuẩn chọn/loại trừ bệnh nhân cho nghiên cứu thử nghiệm lâm sàng.",
        "Đọc hiểu hàng triệu công bố sinh học phân tử gợi ý đích tác dụng thuốc mới."
      ],
      challenges: [
        "Yêu cầu độ tin cậy hiệu chỉnh xác suất (Calibration): mô hình phải biết nói 'chưa đủ dữ kiện' khi thông tin mơ hồ.",
        "Bảo mật tuyệt đối dữ liệu nhạy cảm cá nhân ngay tại hạ tầng nội bộ bệnh viện (On-premise)."
      ]
    },
    {
      id: "legal-regtech-ai",
      title: "Thẩm Định Pháp Lý Tự Động & Công Nghệ Tuân Thủ (RegTech)",
      category: "domain",
      categoryLabel: "Chuyên sâu (Code, Y sinh, Luật)",
      icon: "⚖️",
      shortDesc: "Phân tích cấu trúc điều khoản tham chiếu chéo phức tạp trong hệ thống luật pháp và hợp đồng kinh tế, phát hiện điều khoản bất lợi và tự động đề xuất bản sửa đổi.",
      archBadge: "Legal Reasoning Model + Hierarchical Statutory Graph + Clause Diff Engine",
      metrics: "LegalBench, High-Risk Clause Recall (>99%), Citation Accuracy",
      pipeline: ["Hierarchical Clause Parsing", "Playbook Policy Matching", "Statutory Validity Verification", "Redline Markup Generation"],
      exampleInput: "Rà soát hợp đồng liên doanh công nghệ 90 trang theo bộ khung tiêu chuẩn bảo vệ quyền sở hữu trí tuệ của doanh nghiệp.",
      exampleOutput: "Phát hiện 4 điều khoản chuyển giao IP ngầm định tại Phụ lục D, đối chiếu Luật Sở hữu trí tuệ hiện hành và xuất văn bản Track Changes đề xuất sửa đổi.",
      realWorld: [
        "Rút ngắn thời gian rà soát hợp đồng thương mại từ nhiều ngày xuống vài phút.",
        "Theo dõi thay đổi thông tư, nghị định mới và tự động đánh giá tác động lên quy trình ngân hàng.",
        "Sàng lọc thông tin tiêu cực và phòng chống tội phạm tài chính (AML/KYC)."
      ],
      challenges: [
        "Tính hiệu lực theo thời gian (văn bản sửa đổi, bổ sung hoặc bãi bỏ một phần điều khoản cũ).",
        "Ngôn ngữ pháp lý đòi hỏi diễn giải chính xác tuyệt đối từng dấu câu và từ nối điều kiện ('và/hoặc', 'trừ khi')."
      ]
    },
    {
      id: "autonomous-multi-agents",
      title: "Hệ Sinh Thái Đa Tác Tử Tự Chủ (Multi-Agent Workflows & MCP)",
      category: "generative",
      categoryLabel: "Suy luận & Tác tử AI",
      icon: "🛸",
      shortDesc: "Nhiều tác tử chuyên biệt (Lập kế hoạch, Nghiên cứu, Lập trình, Kiểm định) phối hợp qua giao thức chuẩn hóa để hoàn thành trọn vẹn dự án phức tạp dài hơi.",
      archBadge: "Coordinator + Specialist Agents + Model Context Protocol (MCP) + Computer Use",
      metrics: "GAIA, OSWorld, End-to-End Task Success & Safety Rate",
      pipeline: ["DAG Task Orchestration", "Parallel Subagent Execution", "MCP Tool & Browser Action", "Cross-Agent Critique", "Verified Artifact"],
      exampleInput: "Thu thập báo cáo ngành năng lượng tái tạo Đông Nam Á 2026, kiểm chứng số liệu chéo từ 3 tổ chức quốc tế, dựng bảng mô hình tài chính và xuất báo cáo tương tác.",
      exampleOutput: "Đội hình 4 Agent chạy song song: thu thập nguồn chính thống, đối chiếu sai số bảng biểu, viết mã trực quan hóa và hoàn thiện báo cáo kèm phụ lục kiểm toán nguồn.",
      realWorld: [
        "Hệ thống Nghiên cứu Chuyên sâu (Deep Research) tổng hợp báo cáo phân tích thị trường chuyên nghiệp.",
        "Tác tử thao tác giao diện phần mềm (GUI/Browser Agents) tự động hóa nghiệp vụ kế toán – vận hành.",
        "Trực chiến vận hành hệ thống đám mây tự động chẩn đoán sự cố và cân bằng tải."
      ],
      challenges: [
        "Chống tấn công Indirect Prompt Injection khi Agent đọc trang web hoặc tài liệu bên ngoài chứa mã độc câu lệnh.",
        "Thiết kế cơ chế Human-in-the-Loop xác nhận trước các thao tác ghi/xóa quan trọng."
      ]
    }
  ],

  attentionExamples: [
    {
      id: "tired",
      label: "Ngữ cảnh 1: '...nhưng nó quá mệt'",
      tokens: ["Con", "mèo", "đuổi", "con", "chuột", "nhưng", "nó", "quá", "mệt"],
      focusIndex: 6,
      insight: "Với vị ngữ <strong>'quá mệt'</strong> ở cuối câu, đầu Self-Attention của đại từ <strong>'nó'</strong> phóng tia liên kết mạnh nhất tới <strong>'mèo' (58%)</strong> và tính từ <strong>'mệt' (21%)</strong> — mô hình suy luận chính xác chủ thể bị tiêu hao thể lực khi rượt đuổi là con mèo.",
      weights: {
        6: [0.14, 0.58, 0.05, 0.02, 0.04, 0.02, 0.06, 0.03, 0.21],
        2: [0.08, 0.42, 0.12, 0.06, 0.28, 0.01, 0.01, 0.01, 0.01],
        8: [0.05, 0.34, 0.06, 0.02, 0.03, 0.04, 0.32, 0.10, 0.04]
      }
    },
    {
      id: "fast",
      label: "Ngữ cảnh 2: '...vì nó quá nhanh'",
      tokens: ["Con", "mèo", "không", "bắt", "được", "chuột", "vì", "nó", "quá", "nhanh"],
      focusIndex: 7,
      insight: "Chỉ đổi bối cảnh sang <em>'không bắt được... vì nó quá nhanh'</em>, chùm tia Attention của <strong>'nó'</strong> đảo chiều ngay lập tức sang <strong>'chuột' (61%)</strong> thay vì 'mèo' (6%)! Đây là minh chứng kinh điển của khả năng hiểu đồng sở chỉ ngữ nghĩa sâu (Winograd Schema).",
      weights: {
        7: [0.02, 0.06, 0.03, 0.04, 0.02, 0.61, 0.03, 0.05, 0.04, 0.22],
        3: [0.05, 0.35, 0.18, 0.10, 0.08, 0.20, 0.01, 0.01, 0.01, 0.01],
        9: [0.01, 0.04, 0.03, 0.04, 0.02, 0.38, 0.02, 0.31, 0.10, 0.05]
      }
    },
    {
      id: "bank",
      label: "Ngữ cảnh 3: Giải nhập nhằng 'ngân hàng'",
      tokens: ["Giáo", "viên", "cập", "nhật", "ngân", "hàng", "câu", "hỏi", "trắc", "nghiệm"],
      focusIndex: 4,
      insight: "Cụm <strong>'ngân hàng'</strong> hấp thụ ngữ cảnh mạnh từ <strong>'câu hỏi' (25%)</strong>, <strong>'Giáo viên' (18%)</strong> và <strong>'trắc nghiệm' (12%)</strong>, dịch chuyển toàn bộ vector biểu diễn sang miền không gian <em>Kho học liệu giáo dục</em> thay vì Tài chính – Tiền tệ.",
      weights: {
        4: [0.18, 0.08, 0.04, 0.03, 0.06, 0.14, 0.25, 0.14, 0.12, 0.12],
        5: [0.12, 0.06, 0.03, 0.03, 0.22, 0.06, 0.24, 0.14, 0.10, 0.10]
      }
    }
  ],

  ragScenarios: [
    {
      id: "med-policy",
      question: "Phác đồ nội bộ 2026 quy định liều tối đa và chống chỉ định của hoạt chất mới NeuroVex-24 như thế nào?",
      chunks: [
        {
          id: "MED-2026-104",
          title: "Hướng dẫn Dược lâm sàng Nội viện 2026 — Mục 4.8",
          score: 0.95,
          matched: true,
          text: "NeuroVex-24 điều trị đau thần kinh ngoại biên. Liều khởi đầu 25mg/ngày, tối đa tuyệt đối 75mg/ngày chia 2 lần. Chống chỉ định ở bệnh nhân suy thận có eGFR < 30 mL/phút."
        },
        {
          id: "MED-2026-089",
          title: "Tiêu chuẩn Vận hành Kho Dược Sinh phẩm Lạnh",
          score: 0.39,
          matched: false,
          text: "Duy trì nhiệt độ bảo quản 2°C – 8°C và đồng bộ nhật ký cảm biến tự động mỗi 15 phút."
        },
        {
          id: "MED-2026-211",
          title: "Bảng Cảnh báo Tương tác Thuốc — Phụ lục B",
          score: 0.89,
          matched: true,
          text: "Nghiêm cấm dùng đồng thời NeuroVex-24 với chất ức chế MAO trong vòng 14 ngày để phòng ngừa hội chứng serotonin cấp."
        }
      ],
      ragAnswer: "✅ <strong>Kết quả Tổng hợp Đã Kiểm Chứng (Agentic RAG):</strong><br>• <strong>Liều dùng tối đa:</strong> Không vượt quá <strong>75mg/ngày</strong> (chia 2 lần; khởi đầu 25mg/ngày) <code>[Nguồn: MED-2026-104]</code>.<br>• <strong>Chống chỉ định bắt buộc:</strong> Bệnh nhân suy thận có <strong>eGFR &lt; 30 mL/phút</strong> <code>[MED-2026-104]</code> và không phối hợp cùng <strong>thuốc ức chế MAO</strong> trong vòng 14 ngày <code>[MED-2026-211]</code>.",
      noRagAnswer: "🚨 <strong>Cảnh báo Ảo Giác Nghiêm Trọng (Khi Tắt RAG):</strong> Do <em>NeuroVex-24</em> là phác đồ nội bộ mới chưa có trong trọng số tiền huấn luyện, mô hình tự suy diễn theo xác suất ngôn ngữ: <em>\"NeuroVex-24 thường dùng liều 100mg–200mg/ngày và tương đối an toàn cho người suy thận nhẹ đến vừa...\"</em> → <strong>Sai lệch y khoa cực kỳ nguy hiểm!</strong>"
    },
    {
      id: "sla-cloud",
      question: "Cam kết khôi phục thảm họa (RTO/RPO) và mức bồi hoàn SLA gói AstralCloud Enterprise Tier-1 là bao nhiêu?",
      chunks: [
        {
          id: "SLA-ENT-2026",
          title: "Hợp đồng Cam kết Chất lượng AstralCloud Tier-1",
          score: 0.97,
          matched: true,
          text: "Gói Enterprise Tier-1 đảm bảo Uptime >= 99.99%. Cam kết RTO tối đa 15 phút và RPO tối đa 60 giây. Nếu Uptime tháng xuống dưới 99.9%, khách hàng được khấu trừ hoàn 25% phí dịch vụ tháng."
        },
        {
          id: "SLA-STD-2026",
          title: "Điều khoản Gói Tiêu chuẩn Khởi nghiệp",
          score: 0.58,
          matched: false,
          text: "Gói Standard cam kết Uptime 99.5%, phản hồi yêu cầu kỹ thuật trong vòng 4 giờ hành chính."
        }
      ],
      ragAnswer: "✅ <strong>Trích xuất Chính xác Điều khoản Hợp đồng:</strong><br>• <strong>Chỉ số Khôi phục:</strong> RTO tối đa <strong>15 phút</strong>, RPO tối đa <strong>60 giây</strong> cùng cam kết Uptime ≥ 99.99% <code>[Nguồn: SLA-ENT-2026]</code>.<br>• <strong>Chế tài Bồi hoàn:</strong> Hoàn trả <strong>25% cước tháng</strong> nếu Uptime thực tế giảm xuống dưới ngưỡng 99.9% <code>[SLA-ENT-2026]</code>.",
      noRagAnswer: "🚨 <strong>Suy diễn Thiếu Căn Cứ (Khi Tắt RAG):</strong> Mô hình trả lời phỏng đoán theo mặt bằng chung: <em>\"Các gói đám mây doanh nghiệp thường có RTO khoảng 2–4 giờ và mức hoàn tiền 10%...\"</em> → Sai lệch hoàn toàn so với cam kết pháp lý thực tế."
    }
  ],

  multitaskSamples: [
    {
      id: "tech-news",
      label: "Bản tin Đột phá AI Y tế Việt Nam",
      annotatedHtml: "Cuối năm 2026, đội ngũ của <span class='ner-entity ner-PER'>TS. Nguyễn Minh Quân <span class='ner-tag'>PER</span></span> tại <span class='ner-entity ner-ORG'>Trung tâm Nghiên cứu AI Quốc gia <span class='ner-tag'>ORG</span></span> ở <span class='ner-entity ner-LOC'>Hà Nội <span class='ner-tag'>LOC</span></span> đã triển khai thành công hệ thống <span class='ner-entity ner-TECH'>VietBio-MoE 32B <span class='ner-tag'>TECH</span></span> kết hợp kiến trúc <span class='ner-entity ner-TECH'>GraphRAG Lâm sàng <span class='ner-tag'>TECH</span></span>. Giải pháp giúp rút ngắn 70% thời gian tổng hợp bệnh án phức tạp với độ chuẩn xác ấn tượng, dù yêu cầu băng thông đồng bộ máy chủ nội viện ban đầu còn tương đối khắt khe.",
      sentiments: [
        { aspect: "Độ chuẩn xác & Hiệu suất tổng hợp", label: "Tích cực vượt trội (+0.95)", pct: 95, color: "#059669" },
        { aspect: "Giá trị tiết kiệm thời gian bác sĩ", label: "Tích cực (+0.91)", pct: 91, color: "#0096c7" },
        { aspect: "Yêu cầu hạ tầng mạng ban đầu", label: "Thách thức (-0.68)", pct: 68, color: "#e11d48" }
      ],
      summary: "Nhóm TS. Nguyễn Minh Quân (Trung tâm AI Quốc gia, Hà Nội) ra mắt hệ thống VietBio-MoE 32B tích hợp GraphRAG giúp giảm 70% thời gian tổng hợp bệnh án với độ chính xác cao, bên cạnh thách thức về hạ tầng đồng bộ ban đầu."
    },
    {
      id: "device-review",
      label: "Đánh giá Thiết bị AI Cá nhân Thế hệ Mới",
      annotatedHtml: "Trải nghiệm thực tế mẫu kính thông minh tích hợp vi xử lý <span class='ner-entity ner-TECH'>NeuralCore X2 <span class='ner-tag'>TECH</span></span> phân phối bởi <span class='ner-entity ner-ORG'>FutureGear Việt Nam <span class='ner-tag'>ORG</span></span> tại <span class='ner-entity ner-LOC'>TP. Hồ Chí Minh <span class='ner-tag'>LOC</span></span>: tính năng dịch phụ đề nổi trực tiếp bằng mô hình <span class='ner-entity ner-TECH'>Omni-Speech Nhúng <span class='ner-tag'>TECH</span></span> nhanh gần như tức thì, trọng lượng gọng siêu nhẹ, tiếc là thời lượng pin khi bật nhận diện thị giác liên tục mới đạt khoảng 4 tiếng.",
      sentiments: [
        { aspect: "Tốc độ dịch phụ đề thời gian thực", label: "Rất tích cực (+0.97)", pct: 97, color: "#059669" },
        { aspect: "Thiết kế trọng lượng công thái học", label: "Tích cực (+0.89)", pct: 89, color: "#0096c7" },
        { aspect: "Thời lượng pin chế độ Thị giác liên tục", label: "Hạn chế (-0.74)", pct: 74, color: "#e11d48" }
      ],
      summary: "Người dùng tại TP.HCM đánh giá rất cao tốc độ dịch phụ đề tức thì của chip NeuralCore X2 và trọng lượng nhẹ trên kính thông minh từ FutureGear VN, nhưng mong muốn cải thiện thời lượng pin 4 tiếng khi chạy tác vụ thị giác."
    }
  ],

  architectures: [
    {
      badge: "Ultra-Sparse MoE + RLVR",
      title: "Chuyên Gia Thưa & Suy Luận Kiểm Chứng",
      desc: "Hàng trăm tỷ tham số tổng thể nhưng mỗi token chỉ kích hoạt 3–8% chuyên gia phù hợp nhất, kết hợp chuỗi suy luận tự kiểm tra bằng Học tăng cường.",
      models: "Gemini Deep Think, DeepSeek-V3.2 / R2, Qwen 3 MoE, GPT-5 / o-series, Claude 4",
      bestFor: "Tác tử lập trình tự chủ, Giải toán/khoa học phức tạp, Hoạch định đa bước và Điều phối công cụ MCP.",
      tradeoff: "Đỉnh cao trí tuệ suy luận hiện đại với chi phí FLOPs/token tối ưu; cần quản lý ngân sách token suy nghĩ hợp lý."
    },
    {
      badge: "Modern Bidirectional Encoders",
      title: "Bộ Mã Hóa Hai Chiều Tốc Độ Siêu Thanh",
      desc: "Thế hệ Encoder nâng cấp với FlashAttention, RoPE ngữ cảnh dài 8K+ và lượng tử hóa Int8 giúp trích xuất ngữ nghĩa với thông lượng hàng chục nghìn câu/giây.",
      models: "ModernBERT, DeBERTa-v3, PhoBERT-v2, BGE-M3, GLiNER2",
      bestFor: "Tạo Vector nhúng RAG, Cross-Encoder Reranking, Nhận diện thực thể Zero-shot, Phân loại luồng dữ liệu lớn.",
      tradeoff: "Độ trễ chỉ 2–10ms, cực kỳ tiết kiệm tài nguyên máy chủ; chuyên dùng cho đọc hiểu/xếp hạng chứ không sinh văn bản dài."
    },
    {
      badge: "Diffusion & Parallel LLMs",
      title: "Mô Hình Ngôn Ngữ Khuếch Tán Song Song",
      desc: "Khử nhiễu đồng thời toàn bộ khối văn bản qua ít bước lặp thay vì giải mã tuần tự từng từ một, cho tốc độ kết xuất vượt bậc trên GPU hiện đại.",
      models: "Mercury Coder, LLaDA, Block-Diffusion Transformers",
      bestFor: "Chỉnh sửa mã nguồn tức thời (Instant Code Edit), Điền khuyết hai chiều (Infilling), Sinh cấu trúc JSON tốc độ cực cao.",
      tradeoff: "Nhanh gấp 5–10 lần tốc độ sinh tuần tự truyền thống, đặc biệt tỏa sáng khi biết trước khung cấu trúc đầu ra."
    },
    {
      badge: "Hybrid Linear SSM + Attention",
      title: "Kiến Trúc Lai Không Gian Trạng Thái Tuyến Tính",
      desc: "Xen kẽ các tầng Mamba / Gated DeltaNet độ phức tạp O(N) với các tầng Full Attention chiến lược để ghi nhớ ngữ cảnh hàng triệu token siêu tiết kiệm VRAM.",
      models: "Qwen-Next Hybrid, Jamba, Zamba, Mamba-2-Transformer",
      bestFor: "Đọc toàn bộ kho mã nguồn lớn, Phân tích video dài / bộ hồ sơ hàng nghìn trang và Triển khai AI ngay trên thiết bị biên (On-device).",
      tradeoff: "Bộ nhớ KV-Cache gần như cố định khi chuỗi dài ra, giữ trọn tốc độ suy luận ổn định ở ngữ cảnh cực lớn."
    }
  ],

  quiz: [
    {
      question: "1. Cơ chế nào giúp các mô hình kiến trúc Ultra-Sparse Mixture-of-Experts (MoE) đạt trí thông minh của mô hình hàng trăm tỷ tham số nhưng vẫn suy luận rất nhanh?",
      options: [
        "Xóa bỏ hoàn toàn các tầng Attention và chỉ giữ lại một phép cộng tuyến tính.",
        "Bộ định tuyến (Router) chỉ chọn kích hoạt một tập con rất nhỏ các mạng Chuyên gia (Top-K Experts) phù hợp nhất cho từng token thay vì chạy toàn bộ tham số.",
        "Chỉ đọc chữ cái đầu tiên của mỗi câu để đoán phần còn lại.",
        "Nén toàn bộ từ điển tiếng Việt xuống còn đúng 10 token."
      ],
      correct: 1,
      explanation: "Chính xác! Trong kiến trúc Sparse MoE hiện đại, dù tổng dung lượng tri thức có thể lên tới hàng trăm tỷ tham số, mỗi token đi qua chỉ kích hoạt một lượng nhỏ tham số (VD: 15B–37B active), giúp giảm mạnh chi phí tính toán FLOPs."
    },
    {
      question: "2. Sự khác biệt đột phá giữa 'Agentic GraphRAG' thế hệ mới và hệ thống RAG tìm kiếm 1 bước truyền thống là gì?",
      options: [
        "Agentic GraphRAG kết hợp lập kế hoạch truy vấn lặp nhiều bước trên cả Kho Vector lẫn Đồ thị Tri thức, tự đánh giá dữ kiện đã đủ chưa trước khi tổng hợp câu trả lời có trích dẫn.",
        "Agentic GraphRAG tắt hoàn toàn bước truy xuất tài liệu để mô hình tự đoán.",
        "Agentic GraphRAG chỉ tìm kiếm được các tệp âm thanh MP3.",
        "Không có sự khác biệt nào, cả hai chỉ dùng khớp từ khóa chính xác."
      ],
      correct: 0,
      explanation: "Xuất sắc! RAG truyền thống dễ thất bại với câu hỏi đa bước (multi-hop) hoặc câu hỏi tổng quan toàn kho dữ liệu. Kết hợp Đồ thị Tri thức (GraphRAG) cùng vòng lặp tự kiểm tra của Agent giúp kết nối các mối liên hệ sâu và đầy đủ."
    },
    {
      question: "3. Vì sao Học tăng cường với Phần thưởng Kiểm chứng được (RLVR) lại tạo bước nhảy vọt lớn cho các Reasoning LLMs trong Toán học và Kỹ nghệ Phần mềm?",
      options: [
        "Vì nó bắt buộc mô hình không được phép suy nghĩ trung gian.",
        "Vì trình biên dịch code, bộ Unit Test và trình kiểm tra toán học cung cấp tín hiệu đúng/sai khách quan, giúp mô hình tự học cách phát triển chuỗi tư duy, phát hiện lỗi và tự sửa sai.",
        "Vì nó thay thế hoàn toàn GPU bằng CPU đời cũ.",
        "Vì nó chỉ cho phép sinh câu trả lời dài tối đa 5 từ."
      ],
      correct: 1,
      explanation: "Chuẩn xác! Khi có môi trường kiểm chứng khách quan (code chạy qua test, đáp án toán khớp chứng minh), RLVR huấn luyện mô hình hình thành chiến lược suy luận sâu như lập giả thuyết, kiểm thử biên và quay lui (backtracking) khi phát hiện sai sót."
    },
    {
      question: "4. Khi cần xử lý phân loại và bóc tách thực thể cho 20.000 văn bản/giây với độ trễ dưới 10ms và chi phí hạ tầng thấp nhất, kiến trúc nào phù hợp nhất?",
      options: [
        "Mô hình Encoder hai chiều hiện đại tinh gọn đã tinh chỉnh/lượng tử hóa (như ModernBERT, PhoBERT hoặc GLiNER).",
        "Gọi chuỗi 5 tác tử suy luận sâu kèm duyệt trình duyệt cho từng câu ngắn.",
        "Dùng mạng RNN đơn tầng không có cổng nhớ từ năm 1990.",
        "Chuyển văn bản thành video 4K rồi mới phân loại."
      ],
      correct: 0,
      explanation: "Hoàn toàn chính xác! Trong kiến trúc hệ thống thực tế, kỹ sư AI luôn phối hợp thông minh: dùng các mô hình Encoder chuyên biệt siêu nhanh cho luồng dữ liệu khổng lồ (high-throughput) và dành các Reasoning LLMs cho tầng suy luận phức tạp."
    },
    {
      question: "5. Điểm mạnh đặc trưng của hướng nghiên cứu Diffusion Language Models (Mô hình Ngôn ngữ Khuếch tán) so với giải mã tự hồi quy (Autoregressive) thuần túy là gì?",
      options: [
        "Không cần sử dụng bất kỳ bộ nhớ RAM nào.",
        "Khả năng tinh chỉnh và sinh song song toàn bộ khối token qua ít bước khử nhiễu, mang lại tốc độ kết xuất cực cao (đặc biệt khi chỉnh sửa code và điền khuyết hai chiều).",
        "Chỉ hoạt động khi ngắt kết nối bàn phím.",
        "Loại bỏ hoàn toàn nhu cầu biểu diễn số thực."
      ],
      correct: 1,
      explanation: "Tuyệt vời! Thay vì bị khóa cứng bởi tốc độ sinh từng token một từ trái sang phải, các mô hình khuếch tán ngôn ngữ cập nhật đồng thời hàng trăm token trong mỗi bước lặp, mở ra tốc độ phản hồi gần như tức thời."
    }
  ]
};
