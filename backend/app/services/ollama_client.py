import os
import time
import httpx

OLLAMA_URL = os.getenv("OLLAMA_URL", "http://localhost:11434")


async def chat(model: str, user_message: str, system_prompt: str | None = None) -> tuple[str, int]:
    messages = []
    if system_prompt:
        messages.append({"role": "system", "content": system_prompt})
    messages.append({"role": "user", "content": user_message})

    start = time.time()
    async with httpx.AsyncClient(timeout=120.0) as client:
        resp = await client.post(
            f"{OLLAMA_URL}/api/chat",
            json={"model": model, "messages": messages, "stream": False},
        )
        resp.raise_for_status()

    elapsed_ms = int((time.time() - start) * 1000)
    return resp.json()["message"]["content"], elapsed_ms


async def list_models() -> list[str]:
    try:
        async with httpx.AsyncClient(timeout=5.0) as client:
            resp = await client.get(f"{OLLAMA_URL}/api/tags")
            resp.raise_for_status()
            return [m["name"] for m in resp.json().get("models", [])]
    except Exception:
        return []
