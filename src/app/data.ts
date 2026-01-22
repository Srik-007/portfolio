// Blueprint for all simulations ensuring zero 'implicit any' errors
export interface Project {
  id: string;
  cat: 'AGENTIC' | 'RAG' | 'SPACE' | 'ML' | 'UTILITY';
  title: string;
  desc: string;
  stat: string;
  tech: string;
  metrics: string;
  gif: string;
  color: string;
  glowColor: string;
  tag: string;
  repo: string;
}

// 01: Project Fleet Registry
export const allProjects: Project[] = [
  {
    id: "agentic-research",
    cat: "AGENTIC",
    title: "Agentic Research Assistant",
    desc: "Architected an autonomous agent utilizing ReAct logic to route queries between Wikipedia and Arxiv.",
    stat: "+35% Accuracy",
    tech: "LLAMA-3 // LANGCHAIN // FAISS",
    metrics: "Optimized semantic chunking via Recursive Character Splitting.",
    gif: "https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExemVzaGRldjB5OXl4c2ExcmwwaW40cGF4eXRiZWxucHl1c3JwdzRnayZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/2g8EYDN0VWFMY/giphy.gif",
    color: "border-tron-cyan",
    glowColor: "rgba(0, 241, 245, 0.6)",
    tag: "AGENTIC_INFRA",
    repo: "https://github.com/Srik-007/chatbot-with-agents-and-tools"
  },
  {
    id: "enterprise-rag",
    cat: "RAG",
    title: "Enterprise RAG Base",
    desc: "High-fidelity RAG pipeline grounded in a 1M+ token technical corpus.",
    stat: "-25% Latency",
    tech: "FAISS // SENTENCE-TRANSFORMERS",
    metrics: "Tuned FAISS indexing for high-dimensional vector similarity search.",
    gif: "https://media.giphy.com/media/xTiTnmxYYurZndDltK/giphy.gif",
    color: "border-tron-cyan",
    glowColor: "rgba(0, 241, 245, 0.6)",
    tag: "PRODUCTION_RAG",
    repo: "https://github.com/Srik-007/conversation-pdf-uploads-and-chatbot"
  },
  {
    id: "ai-chatbot",
    cat: "AGENTIC",
    title: "AI Chatbot Prototype",
    desc: "Developed a conversational interface utilizing Streamlit for real-time inference and user-intent mapping.",
    stat: "Verified",
    tech: "STREAMLIT // OPENAI // PYTHON",
    metrics: "Optimized UI/UX for low-latency conversational feedback loops.",
    gif: "https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3aDk2b2JuamFwNTk0cHlscHo3eW1vNHlkNmUzcnlnZzh1dnR2bjRvbCZlcD12MV9naWZzX3JlbGF0ZWQmY3Q9Zw/xTiTnmxYYurZndDltK/giphy.gif",
    color: "border-tron-cyan",
    glowColor: "rgba(0, 241, 245, 0.6)",
    tag: "PROTOTYPE_01",
    repo: "https://github.com/Srik-007/ai-chatbot"
  },
  {
    id: "diabetes-prediction",
    cat: "ML",
    title: "Diabetes Prediction Engine",
    desc: "Engineered a predictive model for healthcare diagnostics, focusing on binary classification of patient data.",
    stat: "High Recall",
    tech: "SCIKIT-LEARN // PANDAS // NUMPY",
    metrics: "Implemented SMOTE for dataset imbalance handling to improve minority class recall.",
    gif: "https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3ZXVpM2Q2anR2d2M4Yjc4ZGt0bzhmMXFxOGc1NGJ3MmZ2c282mXlzMCZlcD12MV9naWZzX3JlbGF0ZWQmY3Q9Zw/C4wk6m8Q04DeDRckhj/giphy.gif",
    color: "border-tron-orange",
    glowColor: "rgba(255, 140, 0, 0.6)",
    tag: "DIAGNOSTIC_ML",
    repo: "https://github.com/Srik-007/diabetes-prediction"
  },
  {
    id: "candy-thrust",
    cat: "SPACE",
    title: "Candy Thrust Propulsion",
    desc: "Technical execution of solid-propellant motor tests and hardware safety monitoring.",
    stat: "Verified",
    tech: "SEDS // HARDWARE // SOLIDWORKS",
    metrics: "Monitored propulsion mechanics and engineering safety protocols.",
    gif: "https://media.giphy.com/media/C4wk6m8Q04DeDRckhj/giphy.gif",
    color: "border-tron-orange",
    glowColor: "rgba(255, 140, 0, 0.6)",
    tag: "SEDS_HYD",
    repo: "https://github.com/Srik-007" 
  },
  { id: "movie-prediction", cat: "ML", title: "Movie Success Pred", desc: "Regression model forecasting box-office performance.", stat: "Verified", tech: "PANDAS // SKLEARN", metrics: "Feature Engineering", color: "border-gray-800", glowColor: "rgba(255, 255, 255, 0.2)", repo: "https://github.com/Srik-007/movie-prediction", gif: "", tag: "ML_REGRESSION" },
  { id: "word-prediction", cat: "ML", title: "Next Word Prediction", desc: "LSTM-based sequence modeling for text completion.", stat: "Verified", tech: "TENSORFLOW", metrics: "Sequence Padding", color: "border-gray-800", glowColor: "rgba(255, 255, 255, 0.2)", repo: "https://github.com/Srik-007/word-prediction", gif: "", tag: "RNN_MODEL" },
  { id: "ann-application", cat: "ML", title: "ANN Application", desc: "Custom neural network for pattern recognition.", stat: "Verified", tech: "PYTORCH", metrics: "Backprop Optimization", color: "border-gray-800", glowColor: "rgba(255, 255, 255, 0.2)", repo: "https://github.com/Srik-007/ann-application", gif: "", tag: "DEEP_LEARNING" },
  { id: "harry-potter-ai", cat: "UTILITY", title: "Harry Potter AI", desc: "Creative prompt-engineered character bot.", stat: "Creative", tech: "GEN_AI_BASIC", metrics: "Prompt Engineering", color: "border-gray-800", glowColor: "rgba(255, 255, 255, 0.2)", repo: "https://github.com/Srik-007/harry-potter-ka-ai", gif: "", tag: "CREATIVE_AI" },
  { id: "text-math-solver", cat: "UTILITY", title: "Text Math Solver", desc: "NLP-driven mathematical expression resolver.", stat: "Verified", tech: "PYTHON", metrics: "Equation Parsing", color: "border-gray-800", glowColor: "rgba(255, 255, 255, 0.2)", repo: "https://github.com/Srik-007/text-math-solver", gif: "", tag: "NLP_UTILITY" },
  { id: "gen-ai-basic", cat: "UTILITY", title: "Gen AI Basics", desc: "Foundation-level LLM implementations.", stat: "Verified", tech: "LLM_CONFIG", metrics: "Hyperparameter Tuning", color: "border-gray-800", glowColor: "rgba(255, 255, 255, 0.2)", repo: "https://github.com/Srik-007/gen-ai-basic-app", gif: "", tag: "EDUCATION" },
  { id: "sentiment-rnn", cat: "ML", title: "RNN Sentiment", desc: "Sequence modeling for sentiment classification.", stat: "84% Acc", tech: "LSTM // KERAS", metrics: "Word Embeddings", color: "border-gray-800", glowColor: "rgba(255, 255, 255, 0.2)", repo: "https://github.com/Srik-007", gif: "", tag: "SENTIMENT_AI" }
];

// 02: Professional System Logs
export const systemLogs = [
  { id: "LOG_01", org: "Pineos.ai", role: "AI Engineering Intern", desc: "Engineered RAG-driven chatbots and optimized intent classification accuracy by 40% via Shopify API integration." },
  { id: "LOG_02", org: "ACM Student Chapter", role: "Core Member", desc: "Organized campus-wide workshops focused on Agentic AI frameworks and multi-agent system orchestration." },
  { id: "LOG_03", org: "SEDS Hyderabad", role: "Technical Assistant", desc: "Monitored hardware safety and propulsion mechanics for solid-propellant motor tests." }
];

// 03: Engineering Architecture Philosophy
export const architectureLogic = [
  {
    title: "Structural Integrity",
    desc: "I treat vector databases as foundational loads. Just as a bridge requires stress analysis, RAG systems require 'Semantic Load' evaluation to prevent hallucinations and ensure data reliability under high-token stress."
  },
  {
    title: "Safety Protocols",
    desc: "Engineering fail-safes learned during propulsion motor tests at SEDS Hyderabad apply directly to AI grounding. I implement rigid intent boundaries to ensure autonomous agents stay within safe operational parameters."
  },
  {
    title: "Material Efficiency",
    desc: "Translating Civil Engineering's material efficiency into token-usage optimization. I reduced operational latency by 25% in enterprise pipelines through refined FAISS indexing and modular RAG architecture."
  }
];