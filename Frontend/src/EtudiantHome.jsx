
import { useState } from 'react';
import Navbar from './navbar';
import PropTypes from 'prop-types';
import Carde from './carde';

function PageE() {
    const [chapitres, setChapitres] = useState([]);
    


    return (
        <div className="flex h-screen">
            <div className="w-1/6 bg-gray-300 h-screen"> 
                <Sidebar chapitres={chapitres}  />
            </div>
            <div className="w-5/6"> 
                <div className="h-16 bg-blue-500">
                    <Navbar/>
                </div> 
                <div className="h-screen bg-gray-100 "> 
                    {/* <div className="">
                        {showModal && (
                            <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
                                <div className="bg-white p-4 rounded-md">
                                    <h2 className="text-xl mb-4">Add Chapitre</h2>
                                    <input
                                        type="text"
                                        value={newChapitreName}
                                        onChange={handleChapitreNameChange}
                                        placeholder="Enter chapitre name"
                                        className="border border-gray-400 rounded px-2 py-1 mb-2"
                                    />
                        
                                </div>
                            </div>
                        )}
                    </div> */}
                    <div>
                        {chapitres.map((chapitre) => (
                            <div key={chapitre.id}>
                                {/* <h2 className="ml-2">Chapitre {chapitre.id}: {chapitre.name}</h2>
                                <Carde onDelete={() => handleDelete()} className=" pl-2  " /> */}
                                <div className="flex-row flex">
                                <h2 className=" ml-20 mr-20 text-blue-500 font-semibold ">Chapitre {chapitre.id}: {chapitre.name}</h2>
                                </div>
                                <Carde className="pl-2" />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

const Sidebar = ({ chapitres }) => (
    <div className="bg-blue-800 text-white h-screen w-60 py-4 ">
        <ul> 
            <div className="flex mb-6">
                <ul className="ml-3 mt-14 mb-3 mr-3 text-3xl text-extrabold"> Chapitres </ul> 
            </div>
            {chapitres.map((chapitre) => (
                <li key={chapitre.id} className="py-2 pl-6 hover:text-blue-800 rounded p-1 hover:bg-blue-200 transition duration-300">Chapitre {chapitre.id}: {chapitre.name}</li>
            ))}
        </ul>
    </div>
);


Sidebar.propTypes = {
    chapitres: PropTypes.array.isRequired,
    openModal: PropTypes.func.isRequired,
};

export default PageE;