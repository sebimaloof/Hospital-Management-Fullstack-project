import axios from 'axios'
import React, { useEffect, useState } from 'react'

function Medicine() {
    const [filter, setfilter] = useState('')
    const [medlist, setMedlist] = useState([])

    useEffect(() => {
        axios.get(`http://127.0.0.1:8000/MedicineStockGet/?q=${filter}`)
            .then(res => setMedlist(res.data))
            .catch(err => console.error(err));
    }, [filter]);


    const [showPopup, setShowPopup] = useState(false);
    const [quantity, setQuantity] = useState(1);


    if(quantity==NaN || quantity<1){
        setQuantity(1)
    }
    const [selectedMedicine, setSelectedMedicine] = useState(null);

    const openPopup = (image, name, id, price, stock) => {
        setSelectedMedicine({
            'image': image,
            'name': name,
            'id': id,
            'price': price,
            'stock': stock
        });
        setQuantity(1);
        setShowPopup(true);


    };

    const handleTakeMedicine = () => {


        if (quantity > selectedMedicine.stock) {
            alert('Not enough item ');
            return;
        }

        axios.post('http://127.0.0.1:8000/stockdecrement/', {
            medicine_id: selectedMedicine.id,
            quantity: quantity

        })

            .then((response) => {
                setSelectedMedicine({
                    ...selectedMedicine, stock: response.data.updated_stock
                });

                axios.get(`http://127.0.0.1:8000/MedicineStockGet/?q=${filter}`)
                    .then(res => setMedlist(res.data))
                    .catch(err => console.error(err));

            })
            .catch((err) => {
                console.error(err);
            });


    };

    return (
        <div className='medmain' >
            <div className='mednav' >
                <div className="mednav-title">Medicine's</div>
                <div className="navbar-center">
                    <input
                        type="text"
                        className="search-bar"
                        placeholder="Search Medicine..."
                        name="search_medicine"
                        value={filter}
                        onChange={(e) => setfilter(e.target.value)}
                    />
                </div>
            </div>
            <div className='center' >
                <div className="med-grid">
                    {medlist.map((x, index) => (
                        <div
                            className={`card ${x.medstock < 10 ? "bg-red" : "bg-normal"}`}
                            key={index}
                        >
                            <div className="meddetails">
                                <div className="med-name">{x.medname}</div>
                                <div className="med-price">₹ {x.medprice}</div>

                                <div className="med-stock">
                                    {x.medstock === 0 ? (
                                        <div className="stock-out-text">❌ Stock Out</div>
                                    ) : (
                                        <>Stock: {x.medstock}</>
                                    )}
                                </div>
                            </div>

                            <button
                                className={x.medstock === 0 ? "disable" : "sell-btn"}
                                disabled={x.medstock === 0}
                                onClick={() =>
                                    openPopup(x.medimage, x.medname, x.id, x.medprice, x.medstock)
                                }
                            >
                                Sell
                            </button>
                        </div>
                    ))}
                </div>

                {/* popup sample  */}

                {showPopup && selectedMedicine && (
                    <div className="overlay">
                        <div className="popup">
                            <h3>{selectedMedicine.name}</h3>

                            <p>Total Qty: {selectedMedicine.stock}</p>

                            <div style={{ display: 'flex', gap: '10px' }}>
                                <p>Quantity</p>
                                <input
                                    type="number"
                                    min={1}
                                   
                                    value={quantity}
                                    onChange={(e) => setQuantity(Number(e.target.value))}
                                />
                            </div>
                            <p>total price :{quantity * selectedMedicine.price}</p>

                            <button onClick={() => {
                                handleTakeMedicine();
                                setShowPopup(false)
                            }}>
                                Submit
                            </button>

                            <button className="close" onClick={() => setShowPopup(false)}>
                                ✕
                            </button>
                        </div>
                    </div>
                )}

            </div>




        </div>
    )
}

export default Medicine
