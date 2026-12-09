export default function NavigationCraft({section}:{section:string}){
 return <div className="nav-craft-background" aria-hidden="true"><img src={'/images/nav-craft-'+section.toLowerCase()+'.webp'} alt=""/></div>;
}
