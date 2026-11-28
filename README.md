This project is a homework assignment given in a react course, to practice react components, state, and debugging.

To run the project open the integrated terminal for "series-react" and write "npm install" press enter and then write "npm run dev" and press enter.

1.Because changing a regular variable like let votes only updates it in memory and react doesn't show that anything has changed on screen, using useState keeps the value between renders and tells react to re-render the component whenever we update it with setVotes

2.I used series.id as the key because each series has its own unique id. Using the index is bad here because when we filter or sort the list the indexes change, which can mix up the components and attach a card's state to the wrong series.

3.Because sort() changes the array itself in place instead of returning a new copy, that would overwrite the original data and when turning off the sort button it wouldn't revert back to the original order.