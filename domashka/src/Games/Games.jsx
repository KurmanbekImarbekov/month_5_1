
function Games() {

    const games = () => {
        alert('["NFS MW", "GTA 5", "FIFA 23", "CS GO", "DOTA 2"]')
    }

  return (
    <div className="games">
        <h1 onClick={games}>NFS MW</h1>
    </div>
  )
}

export default Games