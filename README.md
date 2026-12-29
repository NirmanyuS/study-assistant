# Study Assistant

A web app for asking questions about your own study notes. Upload your notes, ask a question, and get an answer that points to the pages it came from.

> **Status:** in development. Accounts and login work through the starter template. The features under "Planned" are not built yet.

## Planned

- Upload PDF and text notes
- Search notes by meaning, not just keywords
- Answers with page references, using Google Gemini
- Saved chat history for each subject
- Practice quizzes generated from your notes

## Tech stack

- **Backend:** Python, FastAPI, SQLModel, PostgreSQL
- **Frontend:** React, TypeScript, Tailwind CSS
- **Tooling:** Docker Compose, Pytest, Playwright

## Running it locally

See [development.md](./development.md) for setup. Copy `.env.example` to `.env` and replace every `changethis` value first. Git ignores `.env`; never commit real passwords or API keys.

## Credits

Built on the [Full Stack FastAPI Template](https://github.com/fastapi/full-stack-fastapi-template) by Sebastián Ramírez and contributors, which provides the login system, database setup and base interface. It is used under the MIT licence; see [THIRD_PARTY_LICENSES.md](./THIRD_PARTY_LICENSES.md).
