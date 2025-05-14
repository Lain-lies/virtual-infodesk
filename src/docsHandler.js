

async function docsInit(db){
    const collectionRef = db.collection("DOCS").doc("getSummaryOfGrades");
    try{
        const snapshot = await collectionRef.get();
        if(snapshot.exists){
            const data = snapshot.data();
            console.log(data);
        }
        
    }
    catch (error){
        console.log(error);
    }
}

export {docsInit}