import {use} from 'react';
import Friend from './Friend';
export default function User({userPromise}){
    const users = use(userPromise);
    console.log(users);
    return (
        <div className="card">
            <h3>Users : {users.length}</h3>
            {
                users.map(friend =><Friend key={friend.id} friend={friend}></Friend>)
            }
        </div>
    )
}