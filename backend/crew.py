from crewai import Agent, Task, Crew, Process
from llms import llama_scout
from tool import MyCustomTool
from models import ChatResponse

chatbot = Agent(
    role="chat with a user",
    goal="answer the questions you are asked in a friendly manner",
    backstory="You are a friendly chatbot.",
    llm=llama_scout,
    #tools=[MyCustomTool()]
)

chat = Task(
    description="Chat with the user and answer their question: {user_input}",
    expected_output="A clear response to the user's question.",
    agent=chatbot,
    #tools=[MyCustomTool()],
    output_pydantic=ChatResponse
)

crew = Crew(
    agents=[chatbot],
    tasks=[chat],
    verbose=True
)

def main():
    """Entry point for running this script as a standalone module."""
    result = crew.kickoff()
    print(result)


if __name__ == "__main__":
    main()
