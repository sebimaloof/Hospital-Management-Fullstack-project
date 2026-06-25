import axios from 'axios'
import React, { useEffect, useState } from 'react'

function Sale() {

  const [sale, setSale] = useState([])

  const today = new Date().toISOString().split("T")[0];

  const todaySales = sale.filter(
    (x) => x.sold_at.split("T")[0] === today
  );


  useEffect(() => {
    axios.get('http://127.0.0.1:8000/sale_history/')
      .then(res => setSale(res.data))
      .catch(err => console.error(err))

  }, [])

  const totalPrice = todaySales.reduce(
    (sum, item) => sum + Number(item.total_price),
    0
  );

  return (

    <div className="center">
      <div>
        <h3>{today}</h3>

        <div className='sale-table'>
          
          <table>
            <thead className="table-head">
              <tr>
                <th>No.</th>
                <th>Name</th>
                <th>Quantity</th>
                <th>Price Per Item</th>
                <th>Total</th>
              </tr>
            </thead>

            <tbody className="sale-info-left">
              {todaySales.length === 0 ? (
                <tr>
                  <td colSpan="5">No sales today</td>
                </tr>
              ) : (
                todaySales.map((x, i) => (
                  <tr key={i}>
                    <td>{i + 1}</td>
                    <td>{x.medicine_name}</td>
                    <td>{x.quantity}</td>
                    <td>{x.price_per_unit}</td>
                    <td>{x.total_price}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div >
    </div >

  )
}

export default Sale
