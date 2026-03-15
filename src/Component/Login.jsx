import { GithubAuthProvider, GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth';

import { auth } from '../assets/Fairebase/Fairebase.init';
import { useState } from 'react';

const googleProvider = new GoogleAuthProvider();
const githubProvider = new GithubAuthProvider();



const Login = () => {
    const [user, setUser] = useState(null);

    const handelgoogleLogin = () => {
        signInWithPopup(auth, googleProvider)
            .then(result => {
                console.log(result.user)
                setUser(result.user)
            })
            .catch(error => {
                console.log(error)
            })
    }
    const handelLogOut = () => {
        signOut(auth, googleProvider).then(() => setUser(null)).catch(error => { console.log(error) })

    }
    const handelGithubLogIn = () => {
        signInWithPopup(auth, githubProvider)
            .then((result) => {
                console.log(result.user)
                setUser(result.user)
            })
            .catch((error) => console.log(error))
    }
    return (
        <div>
            <title>Log In</title>
            {
                user ? <button onClick={handelLogOut}>Log Out</button> :
                    <>
                        <button onClick={handelgoogleLogin}>Google Log In</button>
                        <button onClick={handelGithubLogIn}>Git-Hub Log In</button>
                    </>
            }
            {/* <button onClick={handelgoogleLogin}>Google Log In</button>
            <button onClick={handelLogOut}>Log Out</button> */}

            {user && <div>
                <img src={user.photoURL} alt="" />
                <h1>{user.
                    displayName}</h1>
                <h3>{user.email}</h3>
            </div>}
        </div>
    );
};

export default Login;