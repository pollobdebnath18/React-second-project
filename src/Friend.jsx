export default function Friend({friend}){
    const {name ,email}=friend;
    return (
        <div className="card">
        <h3>Friend : {name}</h3>
        <h3>Email : {email}</h3>
        </div>
    )
}