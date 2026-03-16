const Devoir = require('../models/devoirSchema');
const fs = require('fs');
const path = require('path');
const multer = require('multer');
const upload = multer({ dest: 'uploads/' });
const loginTeacher = require('./Enseignant');
const loginStudent = require('./Etudiant');
const Etudiant = require('../models/etudiantSchema')


const getAllDevoirs = async (req, res) => {
    try {
        // Find all devoirs
        const devoirs = await Devoir.find();

        res.status(200).json({ devoirs });
    } catch (error) {
        console.error('Error fetching devoirs:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

const getDevoirsAndSubmissions= async (req,res)=>{
    try {
        const { devoirId } = req.params;

        // Find the specific devoir by its ID and populate the submittedBy field with student details
        const devoir = await Devoir.findById(devoirId)
            .populate({
                path: 'submittedBy.etudiant',
                select: 'nom prenom groupe' // Sélectionnez les champs que vous voulez récupérer du modèle Etudiant
            });

        if (!devoir) {
            return res.status(404).json({ message: 'Devoir non trouvé' });
        }

        // Extraire les détails du devoir
        const devoirName = devoir.title;
        const devoirDescription = devoir.description;
        const devoirRemiseDate = devoir.dateRemise;

        // Extraire la table submittedBy avec les infos de soumission
        const submittedByList = devoir.submittedBy.map(submission => ({
            nom: submission.etudiant ? submission.etudiant.nom : 'Inconnu',
            prenom: submission.etudiant ? submission.etudiant.prenom : 'Inconnu',
            groupe: submission.etudiant ? submission.etudiant.groupe : 'Inconnu',
            dateSoumission: submission.dateSoumission || 'Non soumis',
            fileId: submission.submittedFile // Include the ID of the submitted file
        }));

        res.status(200).json({ devoirName, devoirDescription, devoirRemiseDate, submittedByList });
    } catch (error) {
        console.error('Erreur lors de la récupération des soumissions :', error);
        res.status(500).json({ message: 'Erreur interne du serveur' });
    }
}
// Controller function to get a single devoir by ID
const getDevoirById = async (req, res) => {
    const devoirId = req.params.devoirId;

    try {
        // Find the devoir by ID
        const devoir = await Devoir.findById(devoirId);

        if (!devoir) {
            return res.status(404).json({ message: 'Devoir not found' });
        }

        res.status(200).json({ devoir });
    } catch (error) {
        console.error('Error fetching devoir:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};





// Controller function to add a new devoir
const addDevoir = async (req, res) => {
    // const {_id , moduleID} = req.body ; 
    // if(checkEstChargeCour(_id,moduleID)) {loginTeacher.loginTeacher(_id) };
    try {
        const { title, description, dateRemise } = req.body;
        const { userId } = req.user; 
            const newDevoir = new Devoir({
                title,
                description,
                dateRemise,
                addedBy: userId // Store enseignant id
            });
            await newDevoir.save();
            res.status(201).json({ success: true, message: 'Devoir added successfully' });
    } catch (error) {
        console.error('Error adding devoir:', error);
        res.status(500).json({ success: false, message: 'Failed to add devoir' });
    }
};

// Controller function to submit work as a file
const submitWork = async (req, res) => {
    try {
        const { devoirId } = req.params;
        const { submittedFile } = req.file;

        // Find the devoir by ID
        const devoir = await Devoir.findById(devoirId);

        if (!devoir) {
            return res.status(404).json({ success: false, message: 'Devoir not found' });
        }

        // Check if the devoir is visible
        if (!devoir.visibility) {
            return res.status(403).json({ success: false, message: 'You cannot submit to a private devoir' });
        }

        // Add submitted work to the devoir
        devoir.submittedBy.push({
            etudiant: req.user.userId,
            submittedFile: {
                fileName: submittedFile.filename, 
                fileType: submittedFile.mimetype
            }
        });

        await devoir.save();
        res.status(201).json({ success: true, message: 'Work submitted successfully' });
    } catch (error) {
        console.error('Error submitting work:', error);
        res.status(500).json({ success: false, message: 'Failed to submit work' });
    }
};

const toggleDevoirVisibility = async (req, res) => {
    try {
        const { devoirId } = req.params;
        const { visibility } = req.body;

        // Find the devoir by ID
        const devoir = await Devoir.findById(devoirId);

        if (!devoir) {
            return res.status(404).json({ success: false, message: 'Devoir not found' });
        }

        // Update the visibility of the devoir
        devoir.visibility = visibility;
        await devoir.save();

        res.status(200).json({ success: true, message: 'Devoir visibility updated successfully' });
    } catch (error) {
        console.error('Error updating devoir visibility:', error);
        res.status(500).json({ success: false, message: 'Failed to update devoir visibility' });
    }
};


const deleteDevoir = async (req, res) => {
    const devoirId = req.params.devoirId;

    try {
        // Find the devoir by its ID and delete it
        const deletedDevoir = await Devoir.findByIdAndDelete(devoirId);

        if (!deletedDevoir) {
            return res.status(404).json({ message: 'Devoir not found' });
        }

        res.status(200).json({ message: 'Devoir deleted successfully', devoir: deletedDevoir });
    } catch (error) {
        console.error('Error deleting devoir:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};


module.exports = {
    getAllDevoirs,
    getDevoirById,
    addDevoir,
    submitWork,
    deleteDevoir,
    getDevoirsAndSubmissions,
    toggleDevoirVisibility
};