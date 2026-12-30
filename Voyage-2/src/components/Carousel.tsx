function Carousel() {
    return(
        <>
            <div id="carouselStacked" className = "carousel slide">
                <div className="d-flex justify-content-between align-items-center">
                    <h5 className = "mb-0">Top Controls</h5>
                    <div>
                        <button className = "btn-icon btn-sm" type="button" data-bs-target="#carouselStacked" data-bs-slide="prev">
                            <span className = "carousel-icon-prev" aria-hidden = "true"></span>
                            <span className = "visually-hidden">Previous</span>
                        </button>
                        <button className = "btn-icon btn-sm" type="button" data-bs-target = "#carouselStacked" data-bs-slide = "next">
                            <span className = "carousel-icon-next" aria-hidden="true"></span>
                            <span className = "visually-hidden">Next</span>
                        </button>
                    </div>
                </div>
                <div className = "carousel-inner rounded-5">
                    <div className = "carousel-item active">
                        <img src=". . ." className = "d-block w-100" alt = ". . ."/>
                    </div>
                    <div className = "carousel-item">
                        <img src = ". . ." className = "d-block w-100" alt = ". . ."/>
                    </div>
                    <div className = "carousel-item">
                        <img src = ". . ." className = "d-block w-100" alt = ". . ."/>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Carousel;