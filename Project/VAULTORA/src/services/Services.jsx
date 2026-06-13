export function Services({title, heading, summary, image}) {
  return (
    <>
      <div className="service">
        <img src={image}/>
        <h1>{title}</h1>
        <h3>{heading}</h3>
        <p>
          {summary}
        </p>
      </div>
    </>
  );
}
