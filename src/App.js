import { useState } from "react";

const initialProjects = [
  {
    id: 118836,
    name: "WebFlow Redesign",
    image: "https://i.pravatar.cc/48?u=118836",
    budget: 1500, // Positive means you still have budget left
  },
  {
    id: 933372,
    name: "SEO Audit",
    image: "https://i.pravatar.cc/48?u=933372",
    budget: -150, // Negative means Scope Creep (worked past the budget)
  },
  {
    id: 499476,
    name: "App Prototype",
    image: "https://i.pravatar.cc/48?u=499476",
    budget: 0, // Exactly 0 means budget is maxed out
  },
];

export default function App() {
  const [showFriend, setShowFriend] = useState(false)
  const [projects, setProjects] = useState(initialProjects)
  const [selectedProject, setSelectedProject] = useState(null)

  function handleAddProjects(project) {
    setProjects([...projects, project])
    setShowFriend(false)
  }

  function handleShowAddFriend() {
    setShowFriend(show => !show)
  }

  function handleSelectedProject(project) {
    setSelectedProject(project)
    if(selectedProject?.id === project?.id) setSelectedProject(null)
  }

  function handleLogWork(cost) {
    setProjects(projects.map(prj => prj.id === selectedProject.id ? {...prj, budget: prj.budget - cost} : prj))
  }

  return (
    <>
    <div className="app">
      <div className="sidebar">
        <ProjectList projects={projects} onSelectedProject={handleSelectedProject} selectedProject={selectedProject} />

        {showFriend && <AddProjectForm onAddProjects={handleAddProjects} />}

        <Button onClick={handleShowAddFriend}>{showFriend ? 'Close' : 'Add Friend'}</Button>
      </div>

      {selectedProject && <LogWorkForm onLogWork={handleLogWork}  />}
      
    </div>
    <Footer/>
    </>
  );
}

function Button({children, onClick}) {
  return <button onClick={onClick} className="button">{children}</button>
} 

function ProjectList({projects, onSelectedProject, selectedProject}) {
  return <ul>
    {projects.map(projects => <Project project={projects} onSelectedProject={onSelectedProject} selectedProject={selectedProject} />)}
  </ul>
}

function Project({project, onSelectedProject, selectedProject}) {
  return <li>
    <img src={project.image} alt={project.name}></img>
    <h3>{project.name}</h3>

    {project.budget > 0 && <p className="green">{project.budget}€ budget remaining</p>}
    {project.budget < 0 && <p className="red">Scope creep: {Math.abs(project.budget)}€ unpaid</p>}
    {project.budget === 0 && <p>Budget maxed out</p>}

    <Button onClick={e => onSelectedProject(project)}>{selectedProject?.id === project.id ? 'Close' : 'Select'}</Button>
  </li>
}

function AddProjectForm({onAddProjects}) {
   const [name, setName] = useState("")
   const [budget, setBudget] = useState("")
   const image = "https://i.pravatar.cc/48"

   function handleSubmit(e) {
    e.preventDefault()


    const id = crypto.randomUUID()
    const newProject = {
      id,
      name,
      budget,
      image
    }

    onAddProjects(newProject)

    setName("")
    setBudget("")
   }

  return <form className="form-add-project" onSubmit={handleSubmit}>
          <label>📁 Project Name</label>
          <input type="text" value={name} onChange={e => setName(e.target.value)} />
          
          <label>🖼 Image URL</label>
          <input type="text" value="https://i.pravatar.cc/48" readOnly />
          
          <label>💰 Starting Budget</label>
          <input type="number" value={budget} onChange={e => setBudget(e.target.value)} />
          
          <Button>Add</Button>
        </form>
}

function LogWorkForm({onLogWork}) {
  const [workHours, setWorkHours] = useState("")
  const [HourRate, setHourRate] = useState("")
  let cost = workHours * HourRate

  function handleSubmit(e) {
    e.preventDefault()

    onLogWork(cost)
  }

  return <form className="form-log-work" onSubmit={e => handleSubmit(e)}>
        <h2>Log work for SEO Audit</h2>
        
        <label>⏱ Hours Worked</label>
        <input type="number" value={workHours} onChange={e => setWorkHours(Number(e.target.value))} />
        
        <label>💵 Hourly Rate (€)</label>
        <input type="number" value={HourRate} onChange={e => setHourRate(Number(e.target.value))}/>
        
        <label>📉 Total Session Cost</label>
        <input type="text" value={cost} disabled />
        
        <Button>Log Session</Button>
      </form>
}

function Footer() {
  return (
    <footer className="footer">
      <p>
        Built by <span className="highlight">Jundullah Sultan</span> 🚀 Inspired by the Jonas React Course
      </p>
    </footer>
  );
}