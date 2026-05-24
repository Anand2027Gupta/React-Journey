

function MyButton(){
  return (
    <button>
      I Love You
    </button>
  );
}

function Devil(){
  return(<>
    <button>Like</button>
    <button>Share</button>
    </>
  );

}

const user = {
  name: 'Hedy Lamarr',
  imageUrl: 'https://i.imgur.com/yXOvdOSs.jpg',
  imageSize: 200,
};

 function Profile() {
  return (
    <>
      <h1>{user.name}</h1>
      <img
        className="avatar"
        src={user.imageUrl}
        alt={'Photo of ' + user.name}
        style={{
          width: user.imageSize,
          height: user.imageSize
        }}
      />
    </>
  );
}

const user2={
  name:"Anand Gupta",
  Course:"B.Tech",
  Branch:"AIML"
}

function Profile2(){
  return(
<>
<h1>{user2.name}</h1>
<h2>{user2.Course}</h2>
<h3>{user2.Branch}</h3>




</>
  );
}

function App() {
  

  return (
    
    <div>
      <h1>Welcome to my app</h1>
      <MyButton />
      <Devil />
      <Profile />
      <Profile2 />
    </div>
    );
}

export default App
