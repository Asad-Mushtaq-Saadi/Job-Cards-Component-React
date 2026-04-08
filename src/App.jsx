import Header from './components/header'
import Card from './components/card'

const App = () => {
  
  const jobs = [
  {
    logo: "https://policyviz.com/wp-content/uploads/2020/12/amazon-logo-square.jpg",
    company: "Amazon",
    post: "5 days ago",
    title: "Senior UI/UX Designer",
    type: "Full Time",
    experience: "Senior",
    pay: "$4500",
    location: "Karachi, Pakistan"
  },
  {
    logo: "https://static.dezeen.com/uploads/2025/05/sq-google-g-logo-update_dezeen_2364_col_0.jpg",
    company: "Google",
    post: "2 days ago",
    title: "Frontend Developer",
    type: "Full Time",
    experience: "Mid",
    pay: "$5000",
    location: "Lahore, Pakistan"
  },
  {
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRfNUQz1m8RNMQPVGGZGFXyQ9NHZpmdGQt5Mw&s",
    company: "Meta",
    post: "1 week ago",
    title: "Product Designer",
    type: "Contract",
    experience: "Senior",
    pay: "$4200",
    location: "Remote"
  },
  {
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4CFl_T9jZFoOeA7Q9qroYdgbCBvEDs9NypA&s",
    company: "Netflix",
    post: "3 days ago",
    title: "UI Designer",
    type: "Part Time",
    experience: "Junior",
    pay: "$2000",
    location: "Islamabad, Pakistan"
  },
  {
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEsx0cmENacsYu8Z3kwcrZJRqc8oFsWe2n3Q&s",
    company: "Microsoft",
    post: "10 days ago",
    title: "UX Researcher",
    type: "Full Time",
    experience: "Mid",
    pay: "$4800",
    location: "Karachi, Pakistan"
  },
  {
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6AgoxHJIXMOtdnsajiCyTy_7jQBVelAJ78g&s",
    company: "Spotify",
    post: "6 days ago",
    title: "Visual Designer",
    type: "Remote",
    experience: "Junior",
    pay: "$2500",
    location: "Remote"
  },
  {
    logo: "https://cdn-icons-png.freepik.com/256/4494/4494647.png",
    company: "Airbnb",
    post: "4 days ago",
    title: "Interaction Designer",
    type: "Full Time",
    experience: "Senior",
    pay: "$5300",
    location: "Dubai, UAE"
  },
  {
    logo: "https://cdn.mos.cms.futurecdn.net/tQxVwcJSowYD7xwWDYidd9.jpg",
    company: "Uber",
    post: "8 days ago",
    title: "UI Engineer",
    type: "Contract",
    experience: "Mid",
    pay: "$3900",
    location: "Karachi, Pakistan"
  },
  {
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpwcEbVCziLZx3k4FqLWiol5cFBAF0C11E8w&s",
    company: "Shopify",
    post: "1 day ago",
    title: "UX Writer",
    type: "Part Time",
    experience: "Junior",
    pay: "$2200",
    location: "Remote"
  },
  {
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIHLSAbqKFkpdC-7Ag_dLgMfg8JMGs7TkU7Q&s",
    company: "LinkedIn",
    post: "2 weeks ago",
    title: "Design Lead",
    type: "Full Time",
    experience: "Senior",
    pay: "$6000",
    location: "Singapore"
  }
];

  
  return (
    <>
      <Header />
      {/* Cards */}
      <div className='cardsContainer'>
        {jobs.map(function(key, idx) {

          return <div key={idx}> <Card logo={key.logo} company={key.company} post={key.post} title={key.title} type={key.type} 
          experience={key.experience} pay={key.pay} location={key.location}/>
          </div>
        })}
        
      </div>

    </>
  )
}

export default App
