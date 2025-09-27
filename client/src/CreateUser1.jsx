
import React, { useState }  from "react";
import axios from 'axios'
import {useNavigate} from 'react-router-dom'

function CreateEvent() {
  // const [imageId,setImageId] = useState()
  const [mainImage, setMainImage] = useState("");
  const [images, setImages] = useState([""]);

const [date,setDate] = useState()
const [place,setPlace] = useState()
const [title ,setTitle] = useState()
const [ text,setText] = useState()

  // const [isNewProduct, setIsNewProduct] = useState(false);   // ✅ جديد أو لا
// const handleImageChange = (index, value) => {
//   const newImages = [...images];
//   newImages[index] = value;
//   setImages(newImages);
// };
const navigate=useNavigate()
const submit = (e) => {
  e.preventDefault();
  axios.post("http://localhost:3001/createEvent", {mainImage,
images,date,place,title,text,

          // ✅ أرسلها للسيرفر

  })
  .then(result => {
    // console.log(result)
        console.log("✅ Added successfully:", result.data); // 👈 check here

      // setTitle(prev => [...prev, result.data]);

    // navigate('/')
        navigate('/eventsch') // ارجع على الصفحة اللي تعرض المنتجات

 })
    .catch(err => console.log(err))

}

  return (
       <div className="d-flex  justify-content-center align-items-center"
         style={{ width: "100vw", height: "100vh",backgroundColor:"blue" }}
>
 <div className="w-50 bg-white rounded p-3">
  <form onSubmit={submit}>
    <h2>Add Event</h2>
    <div className="mb-2">
      <label htmlFor="">date</label>
      <input type="text" placeholder="Enter Name" className="form-control"
        onChange={(e) => setDate(e.target.value)}/>
    </div>

   <div className="mb-2">
      <label htmlFor="">place</label>
      <input type="text" placeholder="Enter place" className="form-control"
              onChange={(e) => setPlace(e.target.value)}/>

    </div>


       <div className="mb-2">
      <label htmlFor="">title </label>
      <input type="text" placeholder="Enter title " className="form-control"
                    onChange={(e) => setTitle(e.target.value)}/>

    </div>
           <div className="mb-2">
      <label htmlFor=""> text</label>
      <input type="text" placeholder="Enter text" className="form-control"
                    onChange={(e) => setText(e.target.value)}/>

    </div>
   
    <div className="mb-2">
  <label>Main Image</label>
  <input
    type="text"
    placeholder="Enter main image URL"
    className="form-control"
    value={mainImage}
    onChange={(e) => setMainImage(e.target.value)}
  />
</div>
    {/* <div className="mb-2">
  <label>Image 1</label>
  <input
    type="text"
    placeholder="Enter first image URL"
    className="form-control"
    value={images[0]}
    onChange={(e) => handleImageChange(0, e.target.value)}
  />
</div>

<div className="mb-2">
  <label>Image 2</label>
  <input
    type="text"
    placeholder="Enter second image URL"
    className="form-control"
    value={images[1]}
    onChange={(e) => handleImageChange(1, e.target.value)}
  />
</div> */}
    
{/* {images.map((img, idx) => (
  <div className="mb-2" key={idx}>
    <label>Image {idx + 1}</label>
    <input
      type="text"
      placeholder={`Enter image ${idx + 1} URL`}
      className="form-control"
      value={img}
      onChange={(e) => {
        const newImages = [...images];
        newImages[idx] = e.target.value;
        setImages(newImages);
        
      }}
      
    />
      </div>

))} */}

<button
  type="button"
  className="btn btn-sm btn-primary"
  onClick={() => setImages([...images, ""])}
>
  + Add Image
</button>

{images.map((img, idx) => (
  <div className="mb-2" key={idx}>
    <label>Image {idx + 1}</label>
    <input
      type="text"
      placeholder={`Enter image ${idx + 1} URL`}
      className="form-control"
      value={img}
      onChange={(e) => {
        const newImages = [...images];
        newImages[idx] = e.target.value;
        setImages(newImages);
      }}
    />
    <button
      type="button"
      className="btn btn-sm btn-danger"
      onClick={() => setImages(images.filter((_, i) => i !== idx))}
    >
      Remove
    </button>
  </div>
))}


{/* <div className="mb-2">
  <label>Image 3</label>
  <input
    type="text"
    placeholder="Enter third image URL"
    className="form-control"
    value={imageId[2]}
    onChange={(e) => handleImageChange(2, e.target.value)}
  />
</div> */}

{/* <div className="mb-2">
  <label>Image 3</label>
  <input
    type="text"
    placeholder="Enter third image URL"
    className="form-control"
    value={imageId[3]}
    onChange={(e) => handleImageChange(3, e.target.value)}
  />
</div> */}
{/* <div className="mb-2">
  <label htmlFor="">Count</label>
  <input
    type="number"
    min="1"
    placeholder="Enter Count"
    className="form-control"
    onChange={(e) => setCount(Number(e.target.value))}
  />
</div> */}
    {/* <div className="mb-2 form-check">
            <input
              type="checkbox"
              className="form-check-input"
              checked={isNewProduct}
              onChange={(e) => setIsNewProduct(e.target.checked)} />
            <label className="form-check-label">منتج جديد</label>
          </div> */}
     {/* <div>  <select onChange={e => setCategory(e.target.value)}>
        <option value="">اختر الفئة</option>
        <option value="خضار وفواكه">خضار وفواكه</option>
        <option value="معجنات">معجنات</option>
        <option value="مشروبات">مشروبات</option>
      </select></div> */}


    <button className="btn btn-success"> Sumbit</button>
  </form>
  </div>
  </div>
  )
}
export default CreateEvent;


