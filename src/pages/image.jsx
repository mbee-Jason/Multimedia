import { FileImage } from 'lucide-react';
import { Trash } from 'lucide-react';
import { useEffect, useState } from 'react';
import styles from "./image.module.css"


const Image = () => {
    // Processus pour ajouter des images dans une galerie ______________________________________________________________________

    // variable pour stocker les images
    const [galleryImage, setGalleryImage] = useState([]);

    useEffect(() =>{
        // variable pour récuprer les images du local storage
        const fetchImages = localStorage.getItem("galleryImage");

        if(fetchImages){
            setGalleryImage(JSON.parse(fetchImages));
        }
    }, []);

    // variable pour sauvegarder les images dans le local storage
    const saveImage = (image) =>{
        localStorage.setItem("galleryImage",JSON.stringify(image))
    }

    // variable pour gérer le formulaire
    const addImage = (imageLink, imageTitle) =>{
        const newImage = {
            id: new Date().getTime(),
            title: imageTitle,
            src: imageLink,
        };
        const updateImages = [...galleryImage, newImage];
        setGalleryImage(updateImages);
        saveImage(updateImages);
    }

    const deleteImage = (id) =>{
        const updatedImages = galleryImage.filter((image) => image.id !== id);
        setGalleryImage(updatedImages);
        saveImage(updatedImages);
    }

    // Processus pour agir sur le formulaire ______________________________________________________________________
    const [imageLink, setImageLink] = useState("");
    const [imageTitle, setImageTitle] = useState("");

    const handleimageLink = (e) =>{
        setImageLink(e.target.value);
    }

    const handleimageTitle = (e) =>{
        setImageTitle(e.target.value);
    }

    const handleSubmit = (e) =>{
        e.preventDefault();
        if(imageLink.trim() && imageTitle.trim()){
            addImage(imageLink, imageTitle);
            setImageLink("");
            setImageTitle("");
        }else{
            alert("Please fill in all fields !");
        }
    }

    return (
        <div className="container">
            <h1 className="titleLink">Image | <FileImage/></h1>
            <form className={styles.imageForm} onSubmit={handleSubmit}>
                <input type="text" placeholder="Enter Image's Link !" value={imageLink} onChange={handleimageLink} />
                <input type="text" placeholder="Enter Image's Title !" value={imageTitle} onChange={handleimageTitle} />
                <button className={styles.buttonSubmit} type="submit">Add Image</button>
            </form>
            <div className={styles.imageContainer}>

                {galleryImage.map((image) => (
                    <div key={image.id} className={styles.imageContent}>
                        <button className={styles.buttonDelete} onClick={() =>{deleteImage(image.id)}}><Trash /></button>

                        <img src={image.src} alt="Gallery Image" />

                        <h5>{image.title}</h5>
                    </div>
                ))}
            </div>
        </div>
    )
}
export default Image;