const fixedCosts = [
  { name: "Mortgage", detail: "Housing" },
  { name: "Insurance", detail: "Coverage" },
  { name: "Savings", detail: "Set aside" },
] as const;

export default function Home() {
  return (
    <main className="budget">
      <header className="budget-header">
        <p className="eyebrow">Monthly budget</p>
        <h1>Personal Finance</h1>
        <p className="lede">
          Fixed costs for the month. Amounts stay blank until a bank statement
          is added.
        </p>
      </header>

      <section aria-labelledby="fixed-costs-heading">
        <h2 id="fixed-costs-heading">Fixed costs</h2>
        <ul className="cost-list">
          {fixedCosts.map((cost) => (
            <li key={cost.name}>
              <div className="cost-copy">
                <p className="cost-name">{cost.name}</p>
                <p className="cost-detail">{cost.detail}</p>
              </div>
              <p className="cost-amount">Not set yet</p>
            </li>
          ))}
        </ul>
        <div className="total">
          <p>Total fixed</p>
          <p>Not set yet</p>
        </div>
      </section>

      <p className="note">
        Statement upload is not set up yet. These three costs are the monthly
        view for a phone.
      </p>
    </main>
  );
}
