import axios from 'axios';
import React, { useEffect, useState } from 'react';


function Department() {
  const [departList, setDepartlist] = useState([])

  const [display, setDisplay] = useState(null)

  const click = (index) => {
    setDisplay(display === index ? null : index);

  }

  const DepDelete = (id, name) => {
    const confirmDelete = window.confirm(`Are you sure you want to delete ${name}?`);
    if (!confirmDelete) return;

    axios.delete(`http://127.0.0.1:8000/Deletedepartment/${id}`)
      .then(() => {
        setDepartlist(prev =>
          prev.filter(dep => dep.id !== id)
        );
      })
      .catch(err => console.error(err))
  }

  useEffect(() => {
    axios.get('http://127.0.0.1:8000/DepartmentGet/')
      .then(res => setDepartlist(res.data))

      .catch(err => console.log(err))
  }, [])


  return (
    <div className='center'>
      <div >
        <h1>Department Datas</h1>

      </div>
      <div>
        {departList.map((x, index) => (
          <div className="departmentItem" key={index} onClick={() => click(index)}>

            <div className='dep-flex' >
              <div className='dep-name'>
                <h4>{x.dep_name}</h4>

              </div>
              <div className='dep-button' onClick={() => DepDelete(x.id, x.dep_name)}>
                <button>Delete</button>
              </div>
            </div>

            {display === index ? (
              <div className='dep_discription' >
                <p>{x.dep_description}</p>
              </div>
            ) : null}

          </div>
        ))}

      </div>
    </div>
  );
}

export default Department;
