export default async function Page({
  params,
}: {
  params: Promise<{ pair: string }>;
}) {
  const ticker = decodeURIComponent((await params).pair);
  const res = await fetch(
    `https://api.kraken.com/0/public/OHLC?pair=${ticker}&interval=1440`
  );
  const json = await res.json();
  const price = +json.result[ticker].at(-1)[1];
  const formatted = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(price);

  return (
    <main>
      <div>
        {ticker}: {formatted}
      </div>
    </main>
  );
}
