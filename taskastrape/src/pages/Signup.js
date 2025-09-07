
import './login.css'
import { useEffect, useState } from 'react'

let id = 1;
function Signup() {
    const [state, setState] = useState([])
    useEffect(() => {
        fetch(`${API_BASE}`)
            .then(res => res.json())
            .then(data => {
                setState(data);
                data.forEach((v) => {
                    if (v) {
                        id = Number(v.id) + 1;
                    }
                });
            });
    }, []);
    function RegisterX(event) {
        event.preventDefault();
        let obj = {
            id,
            Name,
            Email,
            Pass,
            cart: []
        };
        if (Pass !== Cpass) {
            alert('Passwords do not match');
            return;
        }
        let userExists = state.some(user => user.Email === Email);
        if (!userExists) {
            fetch(`${API_BASE}/Users`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(obj),
            }).then((res) => {
                if (res) {
                    alert('Registered Successfully');
                    nevigate('/');
                    return res.json;
                }
            });
        } else {
            alert('Email already exists');
        }
        setName('');
        setEmail('');
        setPass('');
        setCpass('');
    }
    return (
        <div className='L-body'>
            <div className="Login">
                <form action="" onSubmit={(e) => { RegisterX(e) }} className='Login-box'>
                    <span>Register</span>
                    <div className='Login-filed'>
                        <label>Enter your name</label>
                        <input type='text' placeholder='Enter your name' value={Name} onChange={(e) => setName(e.target.value)} />
                    </div>
                    <div className='Login-filed'>
                        <label>Enter your email</label>
                        <input type='text' placeholder='Enter your email' value={Email} onChange={(e) => setEmail(e.target.value)} />
                    </div>
                    <div className='Login-filed'>
                        <label>Create your password</label>
                        <input type='text' placeholder='Enter your password' value={Pass} onChange={(e) => setPass(e.target.value)} />
                    </div>
                    <div className='Login-filed'>
                        <label>Confirm password</label>
                        <input type='text' placeholder='Enter your password' value={Cpass} onChange={(e) => setCpass(e.target.value)} />
                    </div>
                    <div className='Login-2'>
                        <div className='Text'>
                            <span>Show:</span><input type="checkbox" />
                        </div>
                    </div>
                    <input type='submit' />
                </form>
            </div>
        </div>
    )
}

export default Signup