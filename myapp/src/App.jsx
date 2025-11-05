import React, { useState } from 'react';

const ComponentSelector = ({ name, options, selectedOption, onSelect }) => {
  return (
    <div className="mb-4">
      <h3>{name}</h3>
      {options.map((option, index) => (
        <button
          key={index}
          className="btn m-1"
          onClick={() => onSelect(option)}
          style={{
            backgroundColor: selectedOption?.name === option.name ? 'lightgreen' : 'lightgrey',
            borderRadius: '6px',
          }}  
        >
          {option.name} - {option.price} HUF
        </button>
      ))}
    </div>
  );
};

const App = () => {
  const [processor, setProcessor] = useState(null);
  const [memory, setMemory] = useState(null);
  const [motherboard, setMotherboard] = useState(null);
  const [psu, setPsu] = useState(null);
  const [ssd, setSsd] = useState(null);
  const [gpu, setGpu] = useState(null);

  const processors = [
    { name: 'Intel i5', price: 50000 },
    { name: 'Intel i7', price: 75000 },
    { name: 'AMD Ryzen 5', price: 60000 },
  ];

  const memories = [
    { name: '8GB RAM', price: 12000 },
    { name: '16GB RAM', price: 25000 },
    { name: '32GB RAM', price: 45000 },
  ];

  const motherboards = [
    { name: 'ASUS B560', price: 35000 },
    { name: 'Gigabyte B660', price: 40000 },
    { name: 'MSI Z690', price: 55000 },
  ];

  const psus = [
    { name: '500W Corsair', price: 22000 },
    { name: '650W CoolerMaster', price: 30000 },
    { name: '750W Seasonic', price: 40000 },
  ];

  const ssds = [
    { name: '256GB Kingston', price: 10000 },
    { name: '512GB Samsung', price: 18000 },
    { name: '1TB WD Black', price: 32000 },
  ];

  const gpus = [
    { name: 'GTX 1650', price: 95000 },
    { name: 'RTX 3060', price: 150000 },
    { name: 'RX 6600', price: 120000 },
  ];

  const totalPrice = [processor, memory, motherboard, psu, ssd, gpu]
  .reduce((sum, item) => sum + (item?.price || 0), 0);


  return (
    <div className="container text-center mt-4">
      <h2>Számítógép összeszerelő app</h2>

      <ComponentSelector name="Processzor" options={processors} selectedOption={processor} onSelect={setProcessor} />
      <ComponentSelector name="Memória" options={memories} selectedOption={memory} onSelect={setMemory} />
      <ComponentSelector name="Alaplap" options={motherboards} selectedOption={motherboard} onSelect={setMotherboard} />
      <ComponentSelector name="Tápegység" options={psus} selectedOption={psu} onSelect={setPsu} />
      <ComponentSelector name="SSD" options={ssds} selectedOption={ssd} onSelect={setSsd} />
      <ComponentSelector name="Videókártya (GPU)" options={gpus} selectedOption={gpu} onSelect={setGpu} />

      <h3 className="mt-3">Teljes ár: {totalPrice} HUF</h3>
    </div>
  );
};

export default App;
