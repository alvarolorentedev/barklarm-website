---
title: Intelligence and Privacy
description: "Configure Barklarm’s optional local AI or custom inference provider, approve external destinations, and understand model requirements."
---

Barklarm works as a traditional monitoring radiator without AI. Diagnostic evidence and inference are separate opt-ins; choosing an inference mode does not silently enable evidence collection.

## Built-in local AI

1. Enable **Diagnostic evidence** in **Settings → Diagnostics**.
2. Under **Settings → Intelligence**, choose **Built-in local AI**.
3. Review the model name, download size, license and hardware status shown in Barklarm.
4. Select **Download model** when you are ready. The model is downloaded only after this explicit action.
5. Open a supported failure and look under **Why it happened**. Once intelligence is enabled and inference is available, Barklarm queues eligible evidence for analysis. Use **Analyze again** when available to request a fresh analysis.

Barklarm manages a local llama.cpp runtime and the verified Qwen3 1.7B Instruct Q4_K_M model. The model file is about 1.1 GB and is licensed under Apache 2.0. See the [model license](https://huggingface.co/Qwen/Qwen3-1.7B/blob/main/LICENSE).

The managed model needs at least 8 GB RAM; 16 GB is recommended. It also needs free storage for the model and a supported runtime for your operating system and processor. Barklarm checks available hardware and reports when managed inference is unavailable. Native managed-inference qualification is recorded on Apple Silicon macOS. Installers for Intel macOS, Windows x64, and Linux x64 and arm64 are also published. See the [runtime and platform matrix](https://github.com/alvarolorentedev/barklarm-app/blob/v4.1.0/docs/evaluations/0002-runtime-platform-matrix.md). Model inference runs on your computer. Barklarm still uses the network to check connected sources and to download the model after you request it.

The model can be cancelled during download or removed from **Settings → Intelligence**. Barklarm checks the model file’s size, SHA-256 checksum and GGUF header before using it.

## Custom inference provider

Choose **Custom provider** in **Settings → Intelligence**, then enter:

- **Base URL:** the provider’s OpenAI-compatible API base URL.
- **Model:** the model identifier expected by the provider.
- **API key:** optional; when supplied, Barklarm stores it in the operating system credential store.
- **Context window, max output tokens and request timeout:** optional limits for the request.

Use **Test connection** to check the provider without sending diagnostic evidence. Once a custom provider is enabled and usable, Barklarm sends eligible evidence to it for analysis. Private-network and remote providers need destination approval first. Barklarm expects the OpenAI chat-completions contract; compatibility varies by provider. Streaming and tool calling are not supported.

Loopback endpoints such as localhost can use HTTP without destination approval. Barklarm cannot verify whether a local server forwards requests elsewhere. Private-network and remote endpoints require HTTPS and explicit approval before diagnostic evidence can be sent. Review the displayed destination; changing the endpoint or model requires new approval for a private or remote destination. Barklarm rejects redirects.

## What goes where

- **No inference:** monitoring continues; no model is downloaded and no diagnosis request is made.
- **Built-in local AI:** the managed model interprets the selected evidence on the computer where Barklarm runs.
- **Custom local provider:** Barklarm sends the request to the loopback endpoint you configured. The local server’s behavior is outside Barklarm’s control.
- **Custom private or remote provider:** after you approve the destination, Barklarm sends the selected evidence to that provider for inference.

Evidence collection is held in memory and is opt-in. Barklarm redacts recognizable secret patterns, but this cannot guarantee every secret is removed. Review evidence and the destination before enabling or approving external inference.

## Understanding results

AI analysis is a model interpretation of available evidence. Citations link findings to evidence items; open them and check the source. A diagnosis can be incomplete or unavailable when the evidence is thin, conflicting or unsupported. Recommendations are suggestions for you to assess, not commands Barklarm will run.

You can preview and copy an evidence-only prompt even if intelligence is off or no analysis is available. For collection limits and agent prompts, see [Diagnostics and Agent Handoff](/docs/diagnostics). If setup does not work, see [Troubleshooting](/docs/troubleshooting).
