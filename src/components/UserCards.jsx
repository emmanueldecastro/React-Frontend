const UserCards =({ users }) => {
    return (          
        
        <>
        <section className="">
            {users.map((user, index) => (
                <div className="border-2 border-purple-400 p-4 mb-4 rounded-lg shadow-lg" key={index}>
                    <h5>Name: {user.name}</h5>
                    <h5>Email: {user.email}</h5>
                    <h6>Password: {user.password}</h6>

                </div>


            ))}


        </section>
        
        </>



    );
}

export default UserCards;