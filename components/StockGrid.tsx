export default function StockGrid() {

const stocks=[
["RELIANCE","₹2940","+2.4%"],
["TCS","₹4120","-0.4%"],
["INFY","₹1790","+1.2%"],
["ICICI","₹1450","+0.8%"],
["HDFCBANK","₹1880","+0.5%"],
]

return(

<div
className="
overflow-hidden
rounded-xl
"
>

<table
className="w-full"
>

<thead>

<tr
className="
bg-slate-900
"
>

<th className="p-4 text-left">
Symbol
</th>

<th>
Price
</th>

<th>
Change
</th>

</tr>

</thead>

<tbody>

{stocks.map((row)=>(

<tr
key={row[0]}
className="
border-t
border-slate-800
"
>

<td className="p-4">
{row[0]}
</td>

<td>
{row[1]}
</td>

<td
className={
row[2].includes("+")
?
"text-green-400"
:
"text-red-400"
}
>
{row[2]}
</td>

</tr>

))}

</tbody>

</table>

</div>

)

}