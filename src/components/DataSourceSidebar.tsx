import React from "react";
import { IoTrashOutline } from "react-icons/io5";

type ColorRule = {
  operator: string;
  value: number;
  color: string;
};

interface Props {
  selectedField: string;
  setSelectedField: React.Dispatch<React.SetStateAction<string>>;
  colorRules: ColorRule[];
  setColorRules: React.Dispatch<React.SetStateAction<ColorRule[]>>;
}

const DataSourceSidebar: React.FC<Props> = ({
  selectedField,
  setSelectedField,
  colorRules,
  setColorRules,
}) => {
  const handleAddRule = () => {
    setColorRules([...colorRules, { operator: ">", value: 0, color: "#000000" }]);
  };

  const handleRemoveRule = (index: number) => {
    const updatedRules = [...colorRules];
    updatedRules.splice(index, 1);
    setColorRules(updatedRules);
  };

  return (
    <div className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow-md w-full max-w-sm mx-auto md:mx-0">
      <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-5">
        🧭 Data Settings
      </h2>

      {/* Field Selector */}
      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
        Select Data Field
      </label>
      <select
        value={selectedField}
        onChange={(e) => setSelectedField(e.target.value)}
        className="w-full mb-6 px-3 py-2 rounded-md border border-gray-300 dark:border-gray-700 dark:bg-gray-800 dark:text-white focus:ring-blue-500 focus:outline-none"
      >
        <option value="temperature_2m">🌡️ Temperature</option>
        <option value="precipitation">🌧️ Precipitation</option>
        {/* More options can be added here */}
      </select>

      {/* Color Rules Section */}
      <div className="flex justify-between items-center mb-3">
        <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-200">
          🎨 Color Rules
        </h3>
        <button
          onClick={handleAddRule}
          className="px-3 py-1 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
        >
          + Add
        </button>
      </div>

      {/* Color Rules Mapping */}
      {colorRules.map((rule, index) => (
        <div
          key={index}
          className="flex items-center gap-2 mb-3 p-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800"
        >
          <select
            value={rule.operator}
            onChange={(e) => {
              const newRules = [...colorRules];
              newRules[index].operator = e.target.value;
              setColorRules(newRules);
            }}
            className="w-1/4 px-2 py-1 rounded-md border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white text-sm"
          >
            <option value=">">&gt;</option>
            <option value="<">&lt;</option>
            <option value=">=">&ge;</option>
            <option value="<=">&le;</option>
          </select>

          <input
            type="number"
            value={rule.value}
            onChange={(e) => {
              const newRules = [...colorRules];
              newRules[index].value = Number(e.target.value);
              setColorRules(newRules);
            }}
            className="w-1/4 px-2 py-1 rounded-md border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white text-sm"
          />

          <input
            type="color"
            value={rule.color}
            onChange={(e) => {
              const newRules = [...colorRules];
              newRules[index].color = e.target.value;
              setColorRules(newRules);
            }}
            className="w-1/4 h-[34px] border border-gray-300 dark:border-gray-600 rounded-md cursor-pointer"
          />

          <button
            onClick={() => handleRemoveRule(index)}
            className="text-red-500 hover:text-red-700 text-xl ml-auto"
            title="Remove Rule"
          >
            <IoTrashOutline />
          </button>
        </div>
      ))}
    </div>
  );
};

export default DataSourceSidebar;
