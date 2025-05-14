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
        }
        
    }
    catch (error){
        console.log(error);
    }
}
export {docsInit, docsGet}