// Swap any photo by replacing the file of the same name in public/images/.
export default function Media({ name }: { name: string }) {
  return <span className="media"><img src={`/images/${name}.jpg`} alt="" /></span>;
}
