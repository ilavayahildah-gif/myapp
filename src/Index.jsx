import logo from './assets/meal-icon.svg'

function Index(){
    return(
        <div className="card">
            <img className='card-image' src={logo} alt="logo"></img>
            <h2 className='card-title'>TheMealDB</h2>
            <p className='card-text'>TheMealDB API is a free and open RESTful API that provides detailed information about meals, dishes, ingredients, and categories from around the world. It’s commonly used for recipe apps, food explorers, or culinary learning platforms.</p>
        </div>
    );
}


export default Index