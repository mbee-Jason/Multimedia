const notFound = () => {
    return (
        <div className="notfound-container">
            <div className="glass-card">
                <h1 className="glitch">404</h1>
                <p>Oups ! Cette page n'existe pas.</p>
                <a href="/" className="home-btn">Retour à l'accueil</a>
            </div>
        </div>
    )
}
export default notFound;