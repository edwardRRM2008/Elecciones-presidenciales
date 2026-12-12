import './BtnNormal.css';

export const BtnNormal = ({ texto, onClick, type = 'button' }) => {
  return (
    <>
    <button
    className='btn-pro123'
    type={type}
    onClick={onClick}>
    {texto}
    </button>
    </>
  )
}
