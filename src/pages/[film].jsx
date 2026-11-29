import { getMovieById } from "@/API/getMovieById";
import { useEffect, useState } from "react";
import { baseImagePath } from "@/service/baseImagePath";
// import { Header } from "@/components/Header";
import styled from "@emotion/styled";
import { Header } from "@/components/Header";
import { getFavorite, addFavorite, remove } from "./api/favorite";

export async function getServerSideProps(context) {
  const data = await getMovieById({ id: context.query.film });
  return {
    props: { data },
  };
}

const BackDrop = styled.div`
  min-height: 100vh;
  background-color: gray;
  background-image: url("${(props) => props.imageUrl}");
  background-size: cover;
`;
const FilmContainer = styled.div`
  width: 80%;
  margin-left: auto;
  margin-right: auto;
  border: 3px solid black;
  padding: 40px;
  background-color: #000000ed;
  border-radius: 40px;
  box-shadow: 0px 0px 20px white;
  & .head {
    display: flex;
    justify-content: space-between;
    & h1 {
      color: white;
      font-size: 80px;
    }
  }
  & .poster {
    width: 300px;
  }
`;

export default function Films({ data }) {
  const [favorite, setFavorite] = useState([])


  useEffect(() => {
    (async () => {
      try {
        const user = window.localStorage.getItem("user");
        if (!user) {
          return
        }
        const userData = JSON.parse(user);
        const fav = await getFavorite(userData.id);
        setFavorite(fav);
      } catch(err) {
      console.log(err);
      }
    })();
    console.log(data);
  }, []);

  const isFavorite = () => {
    return favorite.some((item) => item === data.id)
  };

  const onAdd = async () => {
    try {
        const user = window.localStorage.getItem("user");
        if (!user) {
          return
        }
        const userData = JSON.parse(user);
        await addFavorite(userData.id, data.id);
        setFavorite((prev) => [...prev, data.id])
    } catch(err) {
      console.log(err);
    }
  }
  //poster_path
  return (
    <BackDrop imageUrl={baseImagePath + data.backdrop_path}>
      <Header />
      <FilmContainer>
        <div className="head">
          <h1>{data.title}</h1>
          <h5>Release date: {data.release_date}</h5>
          <h5>{data.tagline}</h5>
          <h5>Runtime: {data.runtime} minutes</h5>
          <h5>Vote average: {data.vote_average}</h5>
          <p>{data.overview}</p>
          <div className="poster">
            <img src={baseImagePath + data.poster_path} alt="" />
          </div>
        </div>
        <button onClick={onAdd} disabled={isFavorite()}>Додати в улюблені</button>
        <buttun disabled={!isFavorite()}>Видалити з улюблених</buttun>
      </FilmContainer>
    </BackDrop>
  );
}
