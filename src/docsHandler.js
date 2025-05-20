const local = {}

async function docsInit(db){
    local.docsDBCollection = db.collection("DOCS");
    local.inqrDBCollection = db.collection("INQR");

}

async function docsGet(documentName){
    const collectionReference = local.docsDBCollection.doc(documentName);
    try{

        const documentSnapshot = await collectionReference.get();
        if(documentSnapshot.exists){
            const data = documentSnapshot.data();
            return data;
        }
        
    }
    catch (error){
        console.log(error);
    }
        
    return null;
}


async function inqrGet(documentName){
    const collectionReference = local.inqrDBCollection.doc(documentName);
    try{

        const documentSnapshot = await collectionReference.get();
        if(documentSnapshot.exists){
            const data = documentSnapshot.data();
            return data;
        }
        
    }
    catch (error){
        console.log(error);
    }
        
    return null;
}
export {docsInit, docsGet, inqrGet}