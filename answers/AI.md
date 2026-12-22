# Study Buddy — AI session

1. **Model ID** — `ibm/granite-4-micro` from the local `/v1/models` endpoint.

2. **Bubble position** — `alignSelf` controls the horizontal alignment in the column. User messages use `flex-end` and assistant replies use `flex-start`.

3. **Response time** — “What is a React prop?” took 1.11 seconds on this laptop. I timed the app’s `askModel` function, including model lookup and the complete reply.

4. **Server offline** — In step 4 the question stays in the chat but the request rejects without displaying an answer. The user cannot tell whether to wait or retry. The final app shows an error asking me to check LM Studio.

5. **Error handling** — `try` requests the answer and appends it to the chat. `catch` displays the connection error if the request fails. `finally` always resets the loading flag so I can send another message.

6. **Quiz me** — I chose React Native components.

> Great! Let's start with a question about React Native components.
>
> Question: What is a component in React Native, and what are some examples of commonly used components?

7. **Compare** — My instruction was “Compare the two ideas in my question. Give one similarity, one key difference and one concrete example. Use three short labelled lines.”

I tested three questions.

- What is the difference between props and state?
- How do arrays and linked lists differ?
- How do HTTP GET and POST differ?

Example reply to the first question

> 1. **Similarity**: Both props and state are used to manage data in React components.
> 2. **Key Difference**: State is managed within the component itself and can change over time, while props are passed from parent to child components and are read-only.
> 3. **Concrete Example**: In a todo app, the state might hold the list of todos, while props could be used to pass the todo text to a child input field.
