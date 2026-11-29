import { getFavorite } from "@/db/favorite";
export default async function handler(req, res) {
  try {
    const body = req.body;
    const user = await getFavorite(body);
    res.status(200).json(user.rows.map((item) => item.movieID));
  } catch (err) {
    console.log(err);
  }
}