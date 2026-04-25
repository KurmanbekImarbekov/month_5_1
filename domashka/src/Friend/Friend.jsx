
const Friend = () => {

    const name = () => {
        console.log('John Doe');
    };

  return (
    <div><button onClick={name}>Friend</button></div>
  )
}

export default Friend