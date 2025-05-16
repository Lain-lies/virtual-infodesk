const local = {}

async function docsInit(db){
    local.dbCollection = db.collection("DOCS");
}

async function docsGet(documentName){
    const collectionReference = local.dbCollection.doc(documentName);
    try{

        const documentSnapshot = await collectionReference.get();
        if(documentSnapshot.exists){
            const data = documentSnapshot.data();
            console.log(data);
            return data;
        }
        
    }
    catch (error){
        console.log(error);
    }
        
    return null;
}
export {docsInit, docsGet}