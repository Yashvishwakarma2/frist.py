# Simple chatbot without API
while True:
    user = input("You: ").lower()
    if user in ["hi", "hello"]:
        print("Bot: Hello! How can I help you?")
    elif "name" in user:
        print("Bot: I am a simple chatbot.")
    elif "bye" in user:
        print("Bot: Goodbye! Have a nice day.")
        break
    else:
        print("Bot: Sorry, I don't understand.")