import { removeFavorite } from "@/db/favorite";

export default async function handler(req, res) {
  try {
    const body = req.body;
    const user = await removeFavorite(body);
    res.status(200).json(user.rows[0]);
  } catch (err) {
    console.log(err);
  }
}