PROTOTYPE (WORK IN PROGRESS)

A menstrual health and contraception support prototype with calendar-based tracking and AI-generated insights. The default model is gpt-6-luna, accessed through the OpenAI API; OPENAI_MODEL can override it.

Run locally (Windows PowerShell):
1. Install Python 3 and extract all files into one folder.
2. Open PowerShell in that folder and run: py -m pip install certifi
3. Set your API key for this session: $env:OPENAI_API_KEY = "your-api-key"
4. Run: py server.py
5. Open http://127.0.0.1:8000 in your browser.

AI features require an API key and may incur API charges. Never share or commit your key. Use simulated data only. This research prototype is not clinically validated and is not medical advice. Run the server locally only.
