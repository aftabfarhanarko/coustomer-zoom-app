import Display from "./Display";

const Card = ({ promiseuse,handeal }) => {
 

  return (
    <div className="grid  grid-cols-1 md:grid-cols-2 px-2 mt-5 gap-4">
      {promiseuse.length === 0 ? <div className="flex justify-center items-center text-center col-span-8 py-[100px]  md:py-[200px] text-2xl bg-white rounded-md">
        <h1>No Customer Tickets All Tickets is Resolved</h1></div> : promiseuse.map((person) => (
        <Display person={person} handeal={handeal} key={person.id}></Display>
      ))}
    </div>
  );
};

export default Card;
