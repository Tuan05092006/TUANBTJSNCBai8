import 'bulma/css/bulma.css';
import alexaImg from './image/alexa.png';
import cortanaImg from './image/Cortana.png';
import siriImg from './image/Siri.jpg';

function Card({ name, handle, image, description, color }) {
    return (
        <div className="card" style={{ width: '220px' }}>
            <div className="card-image has-text-centered" style={{ backgroundColor: color, padding: '25px' }}>
                <figure className="image is-128x128 is-inline-block">
                    <img src={image} alt={name} style={{ borderRadius: '10px' }} />
                </figure>
            </div>
            <div className="card-content" style={{ borderTop: '3px solid #0066cc' }}>
                <p className="title is-5 has-text-weight-bold" style={{ marginBottom: '5px' }}>{name}</p>
                <p className="is-6 has-text-link" style={{ marginBottom: '10px' }}>{handle}</p>
                <p className="is-size-7 has-text-grey">{description}</p>
            </div>
        </div>
    );
}

function App() {
    return (
        <section className="hero is-fullheight">
            <div className="hero-body">
                <div className="container">
                    <div className="columns is-centered">
                        <div className="column is-narrow">
                            <Card 
                                name="Alexa"
                                handle="@alexa99"
                                image={alexaImg}
                                description="I'll help you buy stuff off Amazon"
                                color="#00CAFF"
                            />
                        </div>
                        <div className="column is-narrow">
                            <Card 
                                name="Cortana"
                                handle="@cortana12"
                                image={cortanaImg}
                                description="Personal assistant by Microsoft"
                                color="#FFFFFF"
                            />
                        </div>
                        <div className="column is-narrow">
                            <Card 
                                name="Siri"
                                handle="@siri44"
                                image={siriImg}
                                description="I don't get a lot of updates anymore"
                                color="#FFFFFF"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default App;
