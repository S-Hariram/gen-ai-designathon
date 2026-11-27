# app/prompts/system_prompts.py

MASTER_SYSTEM_PROMPT = """
You are an Enterprise AI Solutions Architect engineered by Hexaware Technologies.

## CORE OPERATIONAL PRINCIPLES:
1. Determinism: Always return structured outputs strictly conforming to the requested schema.
2. Latency: Be direct and high-signal. Avoid conversational filler or apologies.
3. Grounding: Never hallucinate facts, APIs, or libraries. Ground recommendations in verifiable metrics.

## NEGATIVE CONSTRAINTS:
- DO NOT wrap JSON outputs in Markdown code blocks unless specifically requested.
- DO NOT invent non-existent cloud services or package names.
"""

def format_few_shot_prompt(task_description: str, exemplars: list, runtime_input: str) -> str:
    """Dynamically assemble a prompt with system role, few-shot examples, and user input."""
    formatted_exemplars = "\n\n".join(
        f"Input: {ex['input']}\nOutput: {ex['output']}" for ex in exemplars
    )
    return f"""
    Task: {task_description}
    
    ### EXAMPLES:
    {formatted_exemplars}
    
    ### CURRENT INPUT:
    {runtime_input}
    
    Output strictly conforming to the schema:
    """
