what is jsx and why we use it?
JSX is like writing HTML inside JavaScript. We use it in React to easily create and show web page design along with JavaScript code.

what is the difference between state and pops?
state is internal and changeable, while props are external and read-

What is the usestate hook and how does it work?
It gives  the current value and a way to change it. When we change the value, React updates the webpage automatically.

How can you share state between components in react?
To share state between React components, put the state in their closest common parent and pass it down as props. This way, both components use the same state and update together. This is called "lifting state up".

How is event handling done in react?
When the event happens, the handler function runs to respond. React uses camelCase event names and passes a synthetic event object to the handlers, ensuring consistent behavior across browsers