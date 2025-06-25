const Filter = ({filters, onSetFilters}) => {
  return (
    <div>
      search by name:&nbsp;
      <input
        type="text"
        value={filters}
        onChange={(e) => onSetFilters(e.target.value)}
      />
    </div>
  );
};

export default Filter;