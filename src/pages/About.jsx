export default function About() {
  return (
    <>
      <h1 className="page-title">About</h1>

      <section className="card">
        <h3>SaveYoMoney, don't be a brokie!</h3> 
        <p>
          SaveYoMoney helps users record income and expenses,
          understand their spending, and track savings goals.
        </p>      
      </section>

      <section className="card">
        <h2>Team Members</h2>
        <ul>
          <li>Tilong PHE</li>
          <li>Sovichet HANGSOTH</li>
          <li>Yongjiea LIV</li>
        </ul>

        <h2>Github Repo: 
          [<a href="https://github.com/tilongg/personal-finance-tracker-group4" target="_blank" rel="noopener noreferrer">
          Link</a>]</h2>
      </section>
    </>
  );
}
