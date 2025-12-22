---
title: RAG Chatbot
emoji: 🤖
colorFrom: purple
colorTo: red
sdk: docker
app_file: main.py
pinned: false
license: mit
---

# RAG Chatbot Backend for Robotics Handbook

This is the backend service for the Robotics Handbook RAG Chatbot. It provides a conversational interface that allows users to ask questions about robotics concepts and receive answers grounded in the documentation.

## Features

- Natural language Q&A interface for robotics documentation
- Context-aware conversation management
- Source citation for all responses
- Session-based conversation history
- Fast response times with vector similarity search

## Architecture

The backend uses:
- **FastAPI**: For the web framework and API endpoints
- **Qdrant Cloud**: For vector storage and similarity search
- **Cohere**: For document embeddings
- **Google Gemini**: For response generation with tool calling
- **Neon PostgreSQL**: For conversation history storage

## Hugging Face Deployment

This application is designed to run on Hugging Face Spaces using Docker. The following environment variables must be configured:

### Required Environment Variables

- `QDRANT_URL`: Qdrant Cloud endpoint
- `QDRANT_API_KEY`: Qdrant API key
- `COHERE_API_KEY`: Cohere API key
- `GEMINI_API_KEY`: Google Gemini API key
- `DATABASE_URL`: PostgreSQL connection string
- `CHAT_MODEL_NAME`: Name of the LLM model to use
- `OPENROUTER_API_KEY`: OpenRouter API key (fallback option)

### API Endpoints

- `GET /health` - Health check endpoint
- `POST /chat/start` - Start a new chat session
- `POST /chat/{session_token}/message` - Send a message to the chatbot
- `GET /chat/{session_token}/history` - Get conversation history
- `POST /ingest/docs` - Process documentation (admin only) - *Note: This should be run separately before deployment*

## Setup for Local Development

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd my-website
   ```

2. **Navigate to the backend directory**:
   ```bash
   cd chatbot-backend
   ```

3. **Create a virtual environment**:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

4. **Install dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

5. **Set up environment variables**:
   ```bash
   cp .env.example .env
   # Edit .env with your API keys and configuration
   ```

## Usage

1. **Process documentation** (one-time setup, typically done before deployment):
   ```bash
   python run_ingest.py
   ```

2. **Start the server**:
   ```bash
   uvicorn main:app --host 0.0.0.0 --port 7860
   ```

## Environment Variables

- `QDRANT_URL`: Qdrant Cloud endpoint
- `QDRANT_API_KEY`: Qdrant API key
- `COHERE_API_KEY`: Cohere API key
- `GEMINI_API_KEY`: Google Gemini API key
- `DATABASE_URL`: PostgreSQL connection string
- `CHAT_MODEL_NAME`: Name of the LLM model to use (default: gemini-2.0-flash)
- `EMBEDDING_MODEL_NAME`: Name of the embedding model to use (default: embed-english-v3.0)
- `COLLECTION_NAME`: Qdrant collection name for storing embeddings (default: robotics_docs)
- `HOST`: Host address (default: 0.0.0.0)
- `PORT`: Port number (default: 7860)

## Security

- API keys are stored in environment variables
- No secrets are hardcoded in the source code
- CORS is configured to allow all origins (suitable for Hugging Face Spaces)
- Input validation is performed on all user inputs

## Project Structure

```
chatbot-backend/
├── main.py                 # FastAPI application
├── agent.py                # RAG agent logic
├── llm.py                  # LLM client implementation
├── retriever.py            # Qdrant retrieval logic
├── models.py               # Database models
├── schemas.py              # Pydantic schemas
├── database.py             # Database connection
├── tools.py                # Tool definitions
├── validation.py           # Response validation logic
├── conversation_state.py   # Conversation state management
├── document_processor.py   # MDX processing utilities
├── config.py               # Configuration utilities
├── requirements.txt        # Python dependencies
├── Dockerfile              # Docker configuration for Hugging Face
└── README.md               # This file
```