function SnackList() {
  const snacks = [
    {
      name: 'Cheese',
      rank: 4,
    },
    {
      name: 'Popcorn',
      rank: 3,
    },
    {
      name: 'Chocolate',
      rank: 5,
    },
    {
      name: 'Berries',
      rank: 2,
    },
    {
      name: 'Beef Sticks',
      rank: 1,
    },
  ];

  const rankedSnacks = snacks.toSorted((a, b) => a.rank - b.rank);

  return (
    <main>
      <h2>Snack Rankings</h2>

      <ol>
        {rankedSnacks.map((snack) => (
          <li key={snack.name}>{snack.name}</li>
        ))}
      </ol>
    </main>
  );
}

export default SnackList;
