//Lesson-01 Introduction to React
//Exercise: Build an "About Me" Component in this file

export default function StudentWork() {
  //add variables here
  const name = 'Yasmin';
  const age = 26;
  const hobbies = ['Photography', 'Travel', 'Drawing', 'Coffee-Drinking'];

  return (
    <div>
      <h1>About {name}!</h1>

      <p>
        Hello! My name is {name}. I'm {age} years old and I am curious about the
        world.
      </p>

      <ul>
        {hobbies.map((hobby) => (
          <li key={hobby}>{hobby}</li>
        ))}
      </ul>
    </div>
  );
}
