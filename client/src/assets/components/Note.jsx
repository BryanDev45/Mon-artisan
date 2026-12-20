function Notes({note}) {
    const arrondi = Math.round(note);
    const positions = Array.from({length: 5}, (_, i) => i + 1);

    return (
        <div className="etoile" role="img" aria-label={`Note : ${note} sur 5`}>
            {positions.map((position) => (
                <span key={position} aria-hidden="true">
                    {position <= arrondi ? '★' : '☆'}
                </span>
            ))}
        </div>
    );
}

export default Notes;